import { expect, test } from "@playwright/test";

/**
 * E4: both case studies render from the shared project catalog through one
 * typed block renderer. These cases guard that contract rather than the copy.
 */
test("both case studies share the catalog and the next-work chain wraps", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");
  await expect(page.getByRole("link", { name: /Next Work/ })).toHaveAttribute(
    "href",
    "/works/hukomonline-dsai",
  );

  await page.goto("/works/hukomonline-dsai");
  await expect(page.getByRole("link", { name: /Next Work/ })).toHaveAttribute(
    "href",
    "/works/cazbox-supply-management",
  );
});

test("Cazbox team names are underlined and reveal a role tooltip", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  const members = page.locator(".cs-meta__member");
  await expect(members).toHaveCount(2);

  const decoration = await members
    .first()
    .evaluate((node) => getComputedStyle(node).textDecorationLine);
  expect(decoration).toContain("underline");

  // Each name carries a role, so hovering opens the tooltip with the name
  // over its role (Figma `tooltip-role`).
  await members.first().hover();
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toContainText("Intan Ratna Wulan");
  await expect(tooltip).toContainText("Product Manager");

  await members.nth(1).hover();
  await expect(tooltip).toContainText("Stephan Immanuel");
  await expect(tooltip).toContainText("Product Owner");
});

test("every case-study section comes from the model in order", async ({
  page,
}) => {
  const expected: Record<string, string[]> = {
    "/works/cazbox-supply-management": [
      "business-landscape",
      "the-problem",
      "understanding-the-users",
      "setting-design-goals",
      "solution",
    ],
    "/works/hukomonline-dsai": [
      "project-origin",
      "challenge",
      "the-contextual-gap",
      "the-key-insight",
      "defining-the-solution",
      "data-sanitation",
      "variable-architecture",
      "data-extraction",
      "context-documentation",
      "ai-ready-design-system",
      "key-learnings",
    ],
  };

  for (const [route, ids] of Object.entries(expected)) {
    await page.goto(route);

    const rendered = await page
      .locator(".cs-section")
      .evaluateAll((nodes) => nodes.map((node) => node.id));

    expect(rendered).toEqual(ids);

    for (const id of ids) {
      await expect(page.locator(`#${id}-title`)).toHaveCount(1);
    }
  }
});

test("optional blocks are omitted instead of rendering empty shells", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  // Cazbox has no AI-Ready panel stack and no numbered still pair outside
  // the DESIGN.md block; DSAI has both.
  await expect(page.locator(".cs-panels")).toHaveCount(0);
  await expect(page.locator(".cs-stills")).toHaveCount(0);
  await expect(page.locator(".cs-deck")).toHaveCount(1);
  await expect(page.locator(".cs-flow")).toHaveCount(1);

  await page.goto("/works/hukomonline-dsai");

  await expect(page.locator(".cs-panels")).toHaveCount(1);
  await expect(page.locator(".cs-stills")).toHaveCount(1);
  await expect(page.locator(".cs-deck")).toHaveCount(0);
  await expect(page.locator(".cs-goals")).toHaveCount(0);
});

test("impact metrics render from project data, not page copy", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");
  await expect(page.locator(".cs-stat__label")).toHaveText("Estimated");
  await expect(page.locator(".cs-stat__value")).toHaveText("+45%");
  await expect(page.locator(".cs-stat__caption")).toHaveText("Saving time");

  await page.goto("/works/hukomonline-dsai");
  await expect(page.locator(".cs-stat__label")).toHaveText("IMPLEMENTED");
  await expect(page.locator(".cs-stat__value")).toHaveText("85%");
});

/**
 * Figma fidelity: section offsets are read from the two study-case frames
 * (674:857 DSAI, 436:1339 Dashboard) at 1440. A section that drifts means the
 * block model lost a video/paragraph swap or a spacing rule.
 *
 * The DSAI sections from "Variable Architecture" on sit lower than the frame:
 * Figma letterboxes each recording inside a locked 437/500/524/530px panel,
 * while the page lets a recording follow its own ratio at the 997px column
 * (1600x900 → 561px). Every later section inherits that extra height, so their
 * expected values come from the rendered page, not the frame.
 *
 * The revision shifted the DSAI list two ways: the challenge cards are now
 * 317-wide tiles with ±4° tilt and a 10px bottom reserve (+9px from the flow),
 * and the AI-Ready "Token-Driven" panel is a 996x524 surface instead of a
 * full-bleed image (+45px on that section, +56 on Key Learnings).
 */
const FIGMA_SECTIONS: Record<string, Record<string, number>> = {
  "/works/hukomonline-dsai": {
    "project-origin": 1580,
    challenge: 2927,
    "the-contextual-gap": 4515,
    "the-key-insight": 5959,
    "defining-the-solution": 7349,
    "data-sanitation": 8105,
    "variable-architecture": 10602,
    "data-extraction": 11923,
    "context-documentation": 13140,
    "ai-ready-design-system": 15151,
    "key-learnings": 17793,
  },
  "/works/cazbox-supply-management": {
    "business-landscape": 2878,
    "the-problem": 4151,
    "understanding-the-users": 5544,
    // The flow recording keeps its own 1892x1052 ratio at the 997 column
    // (555px) instead of Figma's 998x552 panel, so the two sections after it
    // inherit those extra pixels. The deck above them is also tightened from
    // Figma's 814px stage to hug the cards (see `--cs-deck-stage`), which pulls
    // these two up by the same 198px the deck loses.
    "setting-design-goals": 7909,
    solution: 9188,
  },
};

test("case-study sections keep their Figma offsets at 1440", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const [route, offsets] of Object.entries(FIGMA_SECTIONS)) {
    await page.goto(route);

    const rendered = await page.locator(".cs-section").evaluateAll((nodes) =>
      nodes.map((node) => ({
        id: node.id,
        top: Math.round(node.getBoundingClientRect().top + window.scrollY),
      })),
    );

    expect(rendered.map((section) => section.id)).toEqual(Object.keys(offsets));

    for (const section of rendered) {
      expect(
        Math.abs(section.top - offsets[section.id]),
        `${route}#${section.id} sits at ${section.top}, Figma has ${offsets[section.id]}`,
      ).toBeLessThanOrEqual(2);
    }
  }
});

test("study-case media interleaves with copy the way Figma orders it", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  // Each of these sections puts the recording between two paragraphs; a
  // regression that groups the paragraphs would move the media to the end.
  for (const id of ["project-origin", "the-key-insight"]) {
    const order = await page
      .locator(`#${id}`)
      .evaluate((section) =>
        [...section.querySelectorAll(":scope > .cs-body, :scope > .cs-shot-wrap")]
          .map((node) =>
            node.classList.contains("cs-shot-wrap") ? "media" : "copy",
          ),
      );

    expect(order).toEqual(["copy", "media", "copy"]);
  }

  // Key Learnings: the impact list sits between the opening and closing copy.
  // The list's own subhead reuses `.cs-body`, so skip it.
  const keyLearnings = await page
    .locator("#key-learnings")
    .evaluate((section) =>
      [...section.querySelectorAll(":scope > *")]
        .map((node) => node.className)
        .map((name) =>
          name.includes("cs-subheading")
            ? "subhead"
            : name.includes("cs-points")
              ? "points"
              : name.includes("cs-body")
                ? "copy"
                : "other",
        )
        .filter((kind) => kind !== "other" && kind !== "subhead"),
    );

  expect(keyLearnings).toEqual(["copy", "points", "copy"]);
});

test("case-study navbar stays put and fills white when the TOC reaches it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const read = () =>
    page.evaluate(() => {
      const header = document.querySelector(".site-header")!;
      const style = getComputedStyle(header);
      const band = getComputedStyle(header, "::before");
      const button = header.querySelector(".menu-btn")!;

      return {
        surface: header.getAttribute("data-surface"),
        pinned: header.getAttribute("data-pinned"),
        opacity: style.opacity,
        transform: style.transform,
        bandOpacity: band.opacity,
        buttonBackground: getComputedStyle(button).backgroundColor,
        buttonColor: getComputedStyle(button).color,
      };
    });

  // Over the hero: transparent band, white label, no fill.
  expect(await read()).toMatchObject({
    surface: "dark-soft",
    pinned: null,
    opacity: "1",
    transform: "none",
    bandOpacity: "0",
    buttonColor: "rgb(255, 255, 255)",
  });

  // Scrolling must not hide the navbar on a case study, unlike the other
  // routes — the header holds its place and stays fully opaque.
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(120);
  expect(await read()).toMatchObject({
    pinned: null,
    opacity: "1",
    transform: "none",
  });

  // The hero passes, the TOC reaches the header: the band fades in.
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect
    .poll(async () => (await read()).pinned, { timeout: 4000 })
    .toBe("true");

  // The fill cross-fades in, so read it once it has settled.
  await expect
    .poll(async () => (await read()).bandOpacity, { timeout: 4000 })
    .toBe("1");

  const filled = await read();
  expect(filled.surface).toBe("light");
  expect(filled.buttonBackground).toBe("rgb(20, 20, 20)");
  expect(filled.buttonColor).toBe("rgb(255, 255, 255)");

  // The TOC sits directly under the navbar once it is pinned.
  const tocTop = await page
    .locator(".cs-toc")
    .evaluate((node) => Math.round(node.getBoundingClientRect().top));
  expect(Math.abs(tocTop - 104)).toBeLessThanOrEqual(2);
});

test("desktop TOC links sweep an underline in on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const link = page
    .getByRole("complementary", { name: "Table of Content" })
    .getByRole("link", { name: "Challenge" });

  const scaleX = () =>
    link.evaluate((node) => {
      // The hairline rides the label span so it matches the text width.
      const span = node.querySelector(".cs-toc__text");
      if (!span) {
        return -1;
      }
      const transform = getComputedStyle(span, "::after").transform;
      return transform === "none"
        ? 1
        : Number(transform.slice(transform.indexOf("(") + 1).split(",")[0]);
    });

  // At rest the hairline is collapsed; hover scales it out from the left.
  expect(await scaleX()).toBe(0);

  await link.hover();
  await expect.poll(scaleX, { timeout: 2000 }).toBe(1);
});

test("active TOC link keeps only its colour, no sweep", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  // Scroll into a section so its link becomes current.
  await page.locator("#challenge").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);

  const active = page.locator('.cs-toc__list a[aria-current="location"]');
  await expect(active).toHaveCount(1);

  await active.hover();
  const scaleX = await active.evaluate((node) => {
    const span = node.querySelector(".cs-toc__text");
    if (!span) {
      return -1;
    }
    const transform = getComputedStyle(span, "::after").transform;
    return transform === "none"
      ? 1
      : Number(transform.slice(transform.indexOf("(") + 1).split(",")[0]);
  });

  // The active link never completes the sweep, even on hover.
  expect(scaleX).toBe(0);
});

test("other routes still slide the navbar away on scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const route of ["/", "/works", "/about"]) {
    await page.goto(route);

    // A jump scroll can land between frames without a scroll event the header
    // listens for, so drive it the way a reader does. The wheel keeps running
    // so the hidden state is sustained while it is measured — the header drops
    // `data-scrolling` 260ms after the last event.
    await page.mouse.move(200, 400);
    for (let step = 0; step < 10; step += 1) {
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(45);
    }

    const mid = await page.evaluate(() => {
      const header = document.querySelector(".site-header")!;
      return {
        scrolling: header.getAttribute("data-scrolling"),
        opacity: Number(getComputedStyle(header).opacity),
        pinned: header.getAttribute("data-pinned"),
        bandOpacity: getComputedStyle(header, "::before").opacity,
      };
    });

    expect(mid.scrolling, `${route} should hide while scrolling`).toBe("true");
    expect(mid.opacity, `${route} should be faded out`).toBeLessThan(1);
    expect(mid.pinned, `${route} must never fill`).toBeNull();
    expect(mid.bandOpacity).toBe("0");

    // It comes back once scrolling stops.
    await expect
      .poll(
        () =>
          page.evaluate(
            () =>
              document.querySelector(".site-header")!.getAttribute("data-scrolling"),
          ),
        { timeout: 4000 },
      )
      .toBeNull();
  }
});

test("homepage navbar turns light over About and dark over the works band", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const surface = () =>
    page.locator(".site-header").getAttribute("data-surface");

  // Derive the offsets from the About panel's real position rather than
  // hard-coded pixels, so a hero-height change cannot silently move this test
  // onto a different surface.
  const aboutTop = await page.evaluate(() => {
    const about = document.querySelector(".about");
    if (!about) {
      throw new Error("Homepage has no about section");
    }
    return about.getBoundingClientRect().top + window.scrollY;
  });

  // Every section is in normal flow, so the About panel must actually reach the
  // navbar band before the button reads as light. Land the About top at the
  // viewport top and a little past it, so the band is fully over the panel.
  await page.evaluate((top) => window.scrollTo(0, top + 160), aboutTop);
  await expect.poll(surface, { timeout: 4000 }).toBe("light");

  // The dark works band then takes over again, below the About panel.
  const aboutBottom = await page.evaluate(() => {
    const about = document.querySelector<HTMLElement>(".about");
    return about
      ? about.getBoundingClientRect().top + window.scrollY + about.offsetHeight
      : 0;
  });
  await page.evaluate((top) => window.scrollTo(0, top + window.innerHeight * 0.5), aboutBottom);
  await expect.poll(surface, { timeout: 4000 }).toBe("dark");
});