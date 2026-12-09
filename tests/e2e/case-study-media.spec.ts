import { expect, test } from "@playwright/test";

const DSAI = "/works/hukomonline-dsai";
const CAZBOX = "/works/cazbox-supply-management";

test("case-study recordings autoplay, loop, and carry no player chrome", async ({
  page,
}) => {
  await page.goto(DSAI);

  const videos = page.locator(".cs-shot__media video, .cs-panel__media video");
  await expect(videos).toHaveCount(10);

  for (const handle of await videos.elementHandles()) {
    expect(await handle.getAttribute("controls")).toBeNull();
    expect(await handle.getAttribute("loop")).not.toBeNull();
    expect(await handle.getAttribute("muted")).not.toBeNull();
  }

  // Autoplay only starts once the element is in view.
  const first = page.locator(".cs-shot__media video").first();
  await first.scrollIntoViewIfNeeded();
  await expect
    .poll(() => first.evaluate((node: HTMLVideoElement) => node.paused), {
      timeout: 5000,
    })
    .toBe(false);
});

test("case-study media keep a 12px radius", async ({ page }) => {
  for (const route of [DSAI, CAZBOX]) {
    await page.goto(route);

    const missing = await page.evaluate(() => {
      const nodes = document.querySelectorAll(
        ".cs-shot__media, .cs-panel__media, .cs-flow, .cs-chart__panel, .cs-landscape__panel, .cs-stills__frame",
      );

      return [...nodes]
        .map((node) => ({
          className: node.className,
          radius: getComputedStyle(node).borderTopLeftRadius,
        }))
        .filter((entry) => entry.radius !== "12px");
    });

    expect(missing, `${route} media without a 12px radius`).toEqual([]);
  }
});

/**
 * The recordings used to letterbox inside a panel locked to Figma's height,
 * which painted dark bands above and below any clip with a shorter ratio. The
 * panel now follows the column (997) and the clip's own ratio.
 */
test("recordings fill the 997 column without letterbox bands", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(DSAI);

  const frames = await page.evaluate(() =>
    [...document.querySelectorAll(".cs-shot__media, .cs-panel__media")]
      .map((media) => {
        const video = media.querySelector("video");
        if (!video) {
          return null;
        }

        const box = media.getBoundingClientRect();
        const clip = video.getBoundingClientRect();

        return {
          boxWidth: Math.round(box.width),
          boxHeight: Math.round(box.height),
          clipHeight: Math.round(clip.height),
          ratio: video.videoWidth / video.videoHeight,
        };
      })
      .filter((entry) => entry !== null),
  );

  expect(frames.length).toBe(10);

  for (const frame of frames) {
    expect(frame.boxWidth).toBe(997);
    // The box grows to the clip's height instead of locking a Figma height,
    // so nothing is letterboxed or cropped.
    expect(Math.abs(frame.boxHeight - frame.clipHeight)).toBeLessThanOrEqual(1);
    expect(
      Math.abs(frame.boxHeight - frame.boxWidth / frame.ratio),
    ).toBeLessThanOrEqual(2);
  }
});
