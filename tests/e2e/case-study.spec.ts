import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./support/geometry";

test("Cazbox case study presents the narrative and table of content", async ({
  page,
  isMobile,
}) => {
  await page.goto("/works/cazbox-supply-management");

  await expect(page).toHaveTitle(
    /Solving Operational Friction Across Three Different Teams/,
  );
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Solving Operational Friction Across Three Different Teams",
    }),
  ).toBeVisible();

  await expect(page.locator("#the-problem-title")).toHaveText(
    "More requests. More chaos.",
  );

  if (isMobile) {
    await expect(page.locator(".cs-toc")).toBeHidden();
  } else {
    const toc = page.getByRole("complementary", { name: "Table of Content" });
    await expect(toc).toBeVisible();
    await expect(
      toc.getByRole("link", { name: "The Problem" }),
    ).toHaveAttribute("href", "#the-problem");
  }

  const next = page.getByRole("link", { name: /Next Work/ });
  await expect(next).toHaveAttribute("href", "/works/hukomonline-dsai");
  await expect(next).toContainText(
    "Turning a Design System into Something AI Could Understand",
  );
});

test("hero renders the dashboard-terbaru crop without clipping the brand", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  const hero = page.locator(".cs-hero__media img");
  await expect(hero).toBeVisible();
  await expect(hero).toHaveAttribute("src", /hero-preview\.png/);

  const box = await hero.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width / box!.height).toBeCloseTo(895 / 480, 1);
});

test("hero screenshot emerges from the bottom edge into place", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  // The Cazbox hero reuses the DSAI "rise from below" motion: once settled,
  // the screenshot parks at its layout position with no transform left.
  await expect
    .poll(() =>
      page
        .locator(".cs-hero__media img")
        .evaluate((node) => getComputedStyle(node).transform),
    )
    .toBe("none");

  const gap = await page.evaluate(() => {
    const hero = document.querySelector(".cs-hero")!.getBoundingClientRect();
    const media = document
      .querySelector(".cs-hero__media")!
      .getBoundingClientRect();
    return Math.round(hero.bottom - media.bottom);
  });

  // The artwork sits at the hero's own bottom edge (the clip boundary).
  expect(Math.abs(gap)).toBeLessThanOrEqual(2);
});

test("design goals place all four dashboard-terbaru illustrations", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  const goals = page.locator(".cs-goal");
  await expect(goals).toHaveCount(4);

  for (const index of [1, 2, 3, 4]) {
    const art = goals.nth(index - 1).locator("img");
    await expect(art).toBeVisible();
    await expect(art).toHaveAttribute(
      "src",
      new RegExp(`designgoal-0${index}\\.png`),
    );
  }

  await expect(
    page.locator(".cs-goal__title").filter({ hasText: /./ }),
  ).toHaveCount(4);
});

test("solution gallery keeps every step and its captions", async ({ page }) => {
  await page.goto("/works/cazbox-supply-management");

  await expect(page.locator(".cs-step")).toHaveCount(4);
  await expect(page.locator(".cs-step .cs-shot")).toHaveCount(12);
  await expect(page.locator(".cs-step > .cs-shot > .cs-caption")).toHaveCount(4);
  await expect(page.locator(".cs-step__pair .cs-caption")).toHaveCount(7);

  await expect(page.locator("#solution-title")).toHaveText("Solution");
  await expect(
    page
      .locator(".cs-caption")
      .filter({ hasText: "Ensuring data integrity and audit readiness." }),
  ).toBeVisible();
});

test("solution showcase panels use the Figma dimensions", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/cazbox-supply-management");
  await page.locator("#solution").scrollIntoViewIfNeeded();

  // Let any entry motion finish before measuring.
  await page.waitForTimeout(200);

  const panels = await page.evaluate(() =>
    [...document.querySelectorAll("#solution .cs-shot__media--panel")].map(
      (node) => {
        const box = node.getBoundingClientRect();
        const step = node.closest(".cs-step");
        const index = step
          ? [...step.parentElement!.children].indexOf(step)
          : -1;
        return {
          // A pair panel sits inside `.cs-step__pair`; the lone panel is a
          // direct child shot of the step.
          single: node.closest(".cs-step__pair") === null,
          step: index,
          width: box.width,
          height: box.height,
        };
      },
    ),
  );

  expect(panels).toHaveLength(12);

  for (const panel of panels) {
    if (panel.single) {
      // A lone panel follows its Figma frame: steps 1-2 are 997 x 644
      // (Frame 113/112 → Frame 99/101), steps 3-4 a shallower 997 x 500
      // (Frame 111/110 → Frame 104/107).
      const height = panel.step < 2 ? 644 : 500;
      expect(Math.abs(panel.width - 997)).toBeLessThanOrEqual(2);
      expect(Math.abs(panel.height - height)).toBeLessThanOrEqual(2);
    } else {
      // Side-by-side: 488.5 x 500.5 each.
      expect(Math.abs(panel.width - 488.5)).toBeLessThanOrEqual(2);
      expect(Math.abs(panel.height - 500.5)).toBeLessThanOrEqual(2);
    }
  }
});

test("overview intro uses the dashboard-terbaru preview assets", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  const intro = page.locator(".cs-overview");
  await expect(intro.locator(".cs-overview__pair img")).toHaveCount(2);
  await expect(
    intro.locator('.cs-overview__pair img[src*="preview-01"]'),
  ).toHaveCount(1);
  await expect(
    intro.locator('.cs-overview__pair img[src*="preview-02"]'),
  ).toHaveCount(1);
  await expect(intro.locator('.cs-chart__panel img[src*="preview-03"]')).toHaveCount(
    1,
  );
});

test("overview previews sit where Figma draws them", async ({ page }) => {
  await page.goto("/works/cazbox-supply-management");

  // Figma Frame 117: preview-01 inset at 45/118 in a 489x448 panel,
  // preview-02 flush to the right/bottom corner, and preview-03 flush to the
  // top of its 997x542 panel (y=0, not vertically centred).
  const boxes = await page.evaluate(() =>
    [...document.querySelectorAll(".cs-overview__pair .cs-shot")].map((fig) => {
      const panel = fig.querySelector(".cs-shot__media")!.getBoundingClientRect();
      const img = fig.querySelector("img")!.getBoundingClientRect();
      return {
        src: (fig.querySelector("img") as HTMLImageElement).src,
        left: ((img.x - panel.x) / panel.width) * 100,
        top: ((img.y - panel.y) / panel.height) * 100,
        right: (panel.right - img.right) / panel.width,
        bottom: (panel.bottom - img.bottom) / panel.height,
      };
    }),
  );

  const one = boxes.find((b) => b.src.includes("preview-01"))!;
  expect(Math.abs(one.left - 9.2)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(one.top - 26.3)).toBeLessThanOrEqual(0.5);

  const two = boxes.find((b) => b.src.includes("preview-02"))!;
  expect(two.right, "preview-02 hugs the right edge").toBeLessThanOrEqual(0.02);
  expect(two.bottom, "preview-02 hugs the bottom edge").toBeLessThanOrEqual(0.02);

  const chart = await page.evaluate(() => {
    const panel = document.querySelector(".cs-chart__panel")!.getBoundingClientRect();
    const img = document.querySelector(".cs-chart__panel img")!.getBoundingClientRect();
    return {
      top: ((img.y - panel.y) / panel.height) * 100,
      left: ((img.x - panel.x) / panel.width) * 100,
    };
  });
  expect(chart.top, "preview-03 sits flush with the top").toBeLessThanOrEqual(0.02);
  expect(Math.abs(chart.left - 10.4)).toBeLessThanOrEqual(0.5);
});

test("flow video is served with a poster and playable source", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  const video = page.locator(".cs-flow video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute(
    "poster",
    "/asset/studycase/dashboard/flow.png",
  );
  await expect(video).toHaveAttribute(
    "src",
    "/asset/studycase/dashboard/flow.mp4",
  );

  const source = await page.request.head(
    "/asset/studycase/dashboard/flow.mp4",
  );
  expect(source.ok()).toBe(true);
  expect(source.headers()["content-type"]).toContain("video/mp4");

  const poster = await page.request.head(
    "/asset/studycase/dashboard/flow.png",
  );
  expect(poster.ok()).toBe(true);
  expect(poster.headers()["content-type"]).toContain("image/png");
});

test("case study does not overflow horizontally", async ({ page }) => {
  await page.goto("/works/cazbox-supply-management");

  await expectNoHorizontalOverflow(page);
});

test("case-study sections keep a gap wider than any gap inside them", async ({
  page,
}) => {
  // Figma runs the content on a 352px section rhythm (Frame 204) while the
  // blocks inside one section sit 40/80/152 apart, so a boundary reads as a
  // boundary. The smaller widths used to collapse the section gap onto the
  // widest within-section gap (152 tablet / 88 phone), making every boundary
  // read as just another block. Keep the separation above 2x at every width.
  for (const route of [
    "/works/cazbox-supply-management",
    "/works/hukomonline-dsai",
  ]) {
    for (const width of [390, 768]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);

      const gaps = await page.evaluate(() => {
        const sections = [...document.querySelectorAll(".cs-section")];
        const between = sections
          .slice(1)
          .map((node, index) =>
            Math.round(
              node.getBoundingClientRect().top -
                sections[index].getBoundingClientRect().bottom,
            ),
          );

        let within = 0;
        for (const section of sections) {
          const children = [...section.children];
          for (let index = 1; index < children.length; index += 1) {
            const gap = Math.round(
              children[index].getBoundingClientRect().top -
                children[index - 1].getBoundingClientRect().bottom,
            );
            within = Math.max(within, gap);
          }
        }

        return { between, within };
      });

      expect(gaps.within, `${route} @${width} has blocks to clear`).toBeGreaterThan(
        0,
      );
      expect(gaps.between).toHaveLength(
        route === "/works/hukomonline-dsai" ? 10 : 4,
      );
      for (const gap of gaps.between) {
        expect(
          gap,
          `${route} @${width}: a ${gap}px section gap must clear the ${gaps.within}px gap inside a section`,
        ).toBeGreaterThanOrEqual(gaps.within * 2);
      }
    }
  }
});
