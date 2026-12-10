import { expect, test, type Page } from "@playwright/test";

/* The case-study hero must not spend its entrance behind the page curtain.
 *
 * On a client navigation the router pushes while the cover is still opaque, so
 * the destination mounts behind it. The rise used to start on mount, meaning
 * that by the time the curtain lifted the artwork was already halfway up and
 * the parts that stagger in last had never been visible at all — reported as
 * "the hero animation does not run unless I refresh" and "only some of the
 * DSAI illustrations appear, and not from below".
 *
 * These tests install an observer *before* the click, so the earliest frame
 * after the cover lifts is recorded. `clearProps` wipes the inline styles once
 * the tween completes, so sampling after load would report a false pass. */

interface HeroPose {
  op: number;
  y: number;
  visibility: string;
}

interface CurtainSample {
  curtain: number;
  poses: HeroPose[];
}

async function recordCurtainLift(page: Page, selector: string) {
  await page.evaluate((target) => {
    const yOf = (el: Element) => {
      const tf = getComputedStyle(el).transform;
      if (tf === "none") return 0;
      const parsed = new DOMMatrixReadOnly(tf);
      return Math.round(parsed.m42);
    };

    // Records the hero pose on the first frame the cover is transparent after
    // being opaque, and as a fallback on the first frame the destination hero
    // exists. The hero mounts behind the cover, so sampling before either
    // would be empty; sampling after the tween completes would be a false
    // pass, because `clearProps` restores the plain layout pose.
    const write = (opacity: number, nodes: Element[]) => {
      (window as unknown as { __lift: CurtainSample }).__lift = {
        curtain: opacity,
        poses: nodes.map((node) => ({
          op: Number(getComputedStyle(node).opacity),
          y: yOf(node),
          visibility: getComputedStyle(node).visibility,
        })),
      };
    };

    let sawCover = false;
    const observer = () => {
      const curtain = document.querySelector(".page-curtain");
      const opacity = curtain ? Number(getComputedStyle(curtain).opacity) : 0;
      const nodes = [...document.querySelectorAll(target)];

      if (opacity > 0.5) {
        sawCover = true;
      } else if (sawCover && nodes.length > 0 && opacity <= 0.02) {
        write(opacity, nodes);
        return;
      }

      window.requestAnimationFrame(observer);
    };
    window.requestAnimationFrame(observer);
  }, selector);
}

const readLift = (page: Page) =>
  page.evaluate(
    () => (window as unknown as { __lift?: CurtainSample }).__lift,
  );

/* The cover lifts a few hundred milliseconds after the URL changes, so the
   sample only exists once the observer has seen the cover go down. */
async function waitForLift(page: Page) {
  await expect
    .poll(() => readLift(page).then((lift) => lift !== undefined), {
      timeout: 10_000,
    })
    .toBe(true);

  return (await readLift(page))!;
}

test("the cazbox hero still starts below the fold when the curtain lifts on a client navigation", async ({
  page,
}) => {
  await page.goto("/works");
  await recordCurtainLift(page, ".cs-hero__media > img");

  await page.locator('a[href="/works/cazbox-supply-management"]').first().click();
  await expect(page).toHaveURL(/\/works\/cazbox-supply-management$/);

  const lift = await waitForLift(page);

  // The artwork is at its start pose, not mid-flight: still fully transparent
  // and displaced below its layout position, exactly as on a direct load.
  expect(lift.poses).toHaveLength(1);
  expect(lift.poses[0].op).toBeLessThanOrEqual(0.05);
  expect(lift.poses[0].y).toBeGreaterThan(200);

  // It then settles in place with no leftover inline transform.
  await expect
    .poll(() =>
      page
        .locator(".cs-hero__media > img")
        .evaluate((node) => getComputedStyle(node).transform),
    )
    .toBe("none");
  await expect
    .poll(() =>
      page
        .locator(".cs-hero__media > img")
        .evaluate((node) => getComputedStyle(node).opacity),
    )
    .toBe("1");
});

test("all six dsai hero parts still start below the fold when the curtain lifts on a client navigation", async ({
  page,
}) => {
  await page.goto("/works");
  await recordCurtainLift(page, ".cs-hero__part");

  await page.locator('a[href="/works/hukomonline-dsai"]').first().click();
  await expect(page).toHaveURL(/\/works\/hukomonline-dsai$/);

  const lift = await waitForLift(page);

  // Every part is present and still in its start pose — the failure mode was
  // the leading parts arriving already risen and the trailing ones absent.
  expect(lift.poses).toHaveLength(6);
  for (const pose of lift.poses) {
    expect(pose.op).toBeLessThanOrEqual(0.05);
    expect(pose.y).toBeGreaterThan(100);
  }

  // All six then settle fully visible, with their inline styles handed back
  // to CSS.
  await expect
    .poll(() =>
      page
        .locator(".cs-hero__part")
        .evaluateAll((nodes) =>
          nodes.every(
            (node) =>
              getComputedStyle(node).opacity === "1" &&
              getComputedStyle(node).transform === "none",
          ),
        ),
    )
    .toBe(true);
});

test("the hero stays visible when the entrance never gets a curtain signal", async ({
  page,
}) => {
  // A direct load raises no curtain, so there is nothing to wait for: the
  // artwork must reach its settled state on its own.
  await page.goto("/works/hukomonline-dsai");

  await expect(page.locator(".cs-hero__part")).toHaveCount(6);
  await expect
    .poll(() =>
      page
        .locator(".cs-hero__part")
        .evaluateAll((nodes) =>
          nodes.every((node) => getComputedStyle(node).opacity === "1"),
        ),
    )
    .toBe(true);
});

test("the cazbox hero rise waits for its artwork on a cold load", async ({
  page,
}) => {
  /* A direct visit asks the image optimizer for a freshly built file, which can
     take a second or two. The rise used to start on mount and finish while that
     file was still in flight, so a visitor saw an empty hero and then the
     artwork popping in already settled — reported as "no rise when I go
     straight to the page, but a refresh plays it", the refresh having the
     optimised image cached. */
  await page.route("**/_next/image*", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await route.continue();
  });

  await page.goto("/works/cazbox-supply-management", { waitUntil: "commit" });

  const poseWhenArtworkLanded = await page.evaluate(
    () =>
      new Promise<{ opacity: number; y: number } | null>((resolve) => {
        const deadline = performance.now() + 12_000;
        let posed = false;

        const read = (image: HTMLImageElement) => {
          const style = getComputedStyle(image);
          return {
            opacity: Number(style.opacity),
            y:
              style.transform === "none"
                ? 0
                : Math.round(new DOMMatrixReadOnly(style.transform).m42),
          };
        };

        const tick = () => {
          const image = document.querySelector<HTMLImageElement>(
            ".cs-hero__media > img",
          );

          if (image) {
            const pose = read(image);

            /* Wait for the start pose to be in place first, so the reading
               below is "what the visitor sees the instant the artwork can be
               painted", not a frame from before the entrance was set up. */
            if (!posed && pose.opacity <= 0.05 && pose.y > 200) {
              posed = true;
            }

            if (posed && image.complete && image.naturalWidth > 0) {
              resolve(read(image));
              return;
            }
          }

          if (performance.now() > deadline) {
            resolve(null);
            return;
          }

          requestAnimationFrame(tick);
        };

        tick();
      }),
  );

  /* Without the gate the tween has already finished by the time the optimised
     file lands: the artwork would read as settled here, which is exactly the
     "no animation on a direct visit" report. */
  expect(poseWhenArtworkLanded).not.toBeNull();
  expect(poseWhenArtworkLanded!.opacity).toBeLessThanOrEqual(0.05);
  expect(poseWhenArtworkLanded!.y).toBeGreaterThan(200);

  // It then settles in place, with the inline styles handed back to CSS.
  const hero = page.locator(".cs-hero__media > img");
  await expect.poll(() => hero.evaluate((n) => getComputedStyle(n).opacity)).toBe("1");
  await expect
    .poll(() => hero.evaluate((n) => getComputedStyle(n).transform))
    .toBe("none");
});

test("reduced motion leaves the hero artwork in place with no entrance", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/works");

  await page.locator('a[href="/works/hukomonline-dsai"]').first().click();
  await expect(page).toHaveURL(/\/works\/hukomonline-dsai$/);

  const parts = page.locator(".cs-hero__part");
  await expect(parts).toHaveCount(6);
  await expect(parts.first()).toHaveCSS("opacity", "1");
  await expect(parts.first()).toHaveCSS("transform", "none");
  // Never pushed out of the accessibility tree by a hidden start pose.
  await expect(parts.first()).toHaveCSS("visibility", "visible");
});
