import { expect, test } from "@playwright/test";

const DSAI = "/works/hukomonline-dsai";
const CAZBOX = "/works/cazbox-supply-management";

test.describe("mobile layout", () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) > 767,
    "mobile-only geometry",
  );

  test("case-study hero drops to the mobile padding", async ({ page }) => {
    // Cazbox matches the DSAI gap under the navbar on a phone (104 = 80px bar
    // + 24px air), but keeps its screenshot flush to the hero's bottom edge so
    // it still fades into the gradient. The shared 72px sat above the navbar
    // edge and read as touching it.
    await page.goto(CAZBOX);
    const cazbox = await page.evaluate(() => {
      const style = getComputedStyle(document.querySelector(".cs-hero")!);
      return {
        top: Number.parseFloat(style.paddingTop),
        bottom: Number.parseFloat(style.paddingBottom),
        navbar: document.querySelector(".site-header")!.getBoundingClientRect()
          .height,
      };
    });
    expect(cazbox.top, "Cazbox hero clears the navbar").toBeGreaterThanOrEqual(
      cazbox.navbar,
    );
    expect(cazbox.bottom, "Cazbox hero keeps the screenshot flush").toBe(0);

    // DSAI overrides the shared value so its collage clears the 80px navbar
    // and leaves room below the field/dropdown (the animation origin).
    await page.goto(DSAI);
    const dsai = await page.evaluate(() => {
      const style = getComputedStyle(document.querySelector(".cs-hero")!);
      return {
        top: Number.parseFloat(style.paddingTop),
        bottom: Number.parseFloat(style.paddingBottom),
        navbar: document.querySelector(".site-header")!.getBoundingClientRect()
          .height,
      };
    });
    expect(dsai.top, "DSAI hero clears the navbar").toBeGreaterThanOrEqual(
      dsai.navbar,
    );
    expect(dsai.bottom, "DSAI hero leaves room below the collage").toBeGreaterThan(
      0,
    );
  });

  test("Cazbox chart panel keeps usable width for its image", async ({
    page,
  }) => {
    await page.goto(CAZBOX);

    const { panel, image } = await page.evaluate(() => {
      const element = document.querySelector(".cs-chart__panel")!;
      const img = element.querySelector("img")!;
      return {
        panel: element.getBoundingClientRect().width,
        image: img.getBoundingClientRect().width,
      };
    });

    // Desktop insets of 103/104 left only 129px of a 336px panel.
    expect(image / panel).toBeGreaterThan(0.7);
  });

  test("each showcase panel frames its screenshot in a visible container", async ({
    page,
  }) => {
    await page.goto(CAZBOX);
    await page.locator("#solution").scrollIntoViewIfNeeded();

    // A regression made the crops bleed to the panel edge, so the neutral-01
    // container vanished. Every image must sit inside its panel with a visible
    // margin on at least one axis, and none may spill past the panel.
    const panels = await page.evaluate(() =>
      [...document.querySelectorAll("#solution .cs-shot__media")].map((panel) => {
        const pr = panel.getBoundingClientRect();
        const img = panel.querySelector("img")!;
        const ir = img.getBoundingClientRect();
        return {
          marginX: Math.max(ir.left - pr.left, pr.right - ir.right),
          marginY: Math.max(ir.top - pr.top, pr.bottom - ir.bottom),
          spill: Math.max(
            ir.right - pr.right,
            ir.bottom - pr.bottom,
            pr.left - ir.left,
            pr.top - ir.top,
          ),
          panelRatio: pr.width / pr.height,
        };
      }),
    );

    expect(panels.length).toBe(12);
    for (const panel of panels) {
      // A container is visible when the crop is inset on both axes.
      expect(panel.marginX).toBeGreaterThan(6);
      expect(panel.marginY).toBeGreaterThan(6);
      expect(panel.spill).toBeLessThanOrEqual(1);
    }

    // The four full panels keep their Figma landscape ratio (1.305-2.012) and
    // the pairs keep their 488.5 x 500.5 panel ratio, so the container reads the
    // same as on desktop rather than a forced square.
    const fulls = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          "#solution .cs-step > .cs-shot > .cs-shot__media--panel",
        ),
      ].map((node) => {
        const box = node.getBoundingClientRect();
        return box.width / box.height;
      }),
    );
    expect(fulls).toHaveLength(4);
    for (const value of fulls) {
      expect(value).toBeGreaterThan(1.2);
    }
  });

  test("testimonial cards stay inside the deck stack", async ({ page }) => {
    await page.goto(CAZBOX);

    // The stack grows to its tallest card on a phone; let the entry motion
    // settle (the tilted back cards park their rotate) before measuring.
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.querySelectorAll('.cs-testimonial[data-depth="1"]')].every(
            (node) => getComputedStyle(node).transform !== "none",
          ),
        ),
      )
      .toBe(true);

    const spill = await page.evaluate(() => {
      const deck = document.querySelector(".cs-deck")!.getBoundingClientRect();
      return [...document.querySelectorAll(".cs-testimonial")].map(
        (card) => card.getBoundingClientRect().bottom - deck.bottom,
      );
    });

    for (const delta of spill) {
      // The tilted back cards may poke a few px past the deck, not a card body.
      expect(delta).toBeLessThanOrEqual(16);
    }
  });

  test("the mobile table of contents scrolls instead of running off-screen", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.locator(".cs-mobile-toc__bar").click();

    const panel = await page.evaluate(() => {
      const element = document.querySelector<HTMLElement>(
        ".cs-mobile-toc__panel",
      )!;
      const box = element.getBoundingClientRect();
      return {
        bottom: box.bottom,
        viewport: window.innerHeight,
        scrollable: element.scrollHeight > element.clientHeight + 1,
      };
    });

    expect(panel.bottom).toBeLessThanOrEqual(panel.viewport + 1);
    if (panel.bottom >= panel.viewport - 1) {
      expect(panel.scrollable).toBe(true);
    }
  });

  test("the mobile table of contents bar carries no divider of its own", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.evaluate(() => window.scrollTo(0, 600));

    const border = await page
      .locator(".cs-mobile-toc__bar")
      .evaluate((node) => getComputedStyle(node).borderBottomWidth);

    expect(border).toBe("0px");
  });

  test("a mobile TOC link sweeps an underline in on hover", async ({ page }) => {
    await page.goto(DSAI);
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.locator(".cs-mobile-toc__bar").click();

    const link = page
      .locator(".cs-mobile-toc__list a", { hasText: "Challenge" })
      .first();
    const scaleX = () =>
      link.evaluate((node) => {
        const span = node.querySelector(".cs-toc__text");
        if (!span) {
          return -1;
        }
        const transform = getComputedStyle(span, "::after").transform;
        return transform === "none"
          ? 1
          : Number(transform.slice(transform.indexOf("(") + 1).split(",")[0]);
      });

    // Collapsed at rest; hover grows it from the left.
    expect(await scaleX()).toBe(0);

    await link.hover();
    await expect.poll(scaleX, { timeout: 2000 }).toBe(1);
  });

  test("an open table of contents blurs the page behind it", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.evaluate(() => window.scrollTo(0, 600));

    const scrim = page.locator(".cs-mobile-toc__scrim");
    const read = () =>
      scrim.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          opacity: Number(style.opacity),
          blur: style.backdropFilter,
          background: style.backgroundColor,
        };
      });

    // Closed: the curtain is fully transparent, so it costs nothing.
    expect((await read()).opacity).toBe(0);

    await page.locator(".cs-mobile-toc__bar").click();
    await expect
      .poll(async () => (await read()).opacity, { timeout: 4000 })
      .toBe(1);

    const open = await read();
    expect(open.blur).toContain("blur(");
    // Neutral09 tinted, not a solid fill.
    expect(open.background).toContain("0.24");
  });

  test("opening the table of contents at the top leaves the hero unblurred", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.locator(".cs-mobile-toc__bar").click();

    const edges = await page.evaluate(() => {
      const scrim = document
        .querySelector(".cs-mobile-toc__scrim")!
        .getBoundingClientRect();
      const hero = document.querySelector(".cs-hero")!.getBoundingClientRect();
      const bar = document
        .querySelector(".cs-mobile-toc__bar")!
        .getBoundingClientRect();
      return {
        scrimTop: scrim.top,
        barTop: bar.top,
        heroBottom: hero.bottom,
        scrimPosition: getComputedStyle(
          document.querySelector(".cs-mobile-toc__scrim")!,
        ).position,
      };
    });

    // A fixed, viewport-sized curtain covered the hero too; the curtain now
    // starts at the bar, which rests right below the hero until it pins.
    expect(edges.scrimPosition).toBe("absolute");
    expect(edges.scrimTop).toBeCloseTo(edges.barTop, 0);
    // ±1px: the bar's own top rounding.
    expect(edges.scrimTop).toBeGreaterThanOrEqual(edges.heroBottom - 1);
  });

  test("closing the table of contents animates like opening it", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.evaluate(() => window.scrollTo(0, 600));

    const panel = page.locator(".cs-mobile-toc__panel");
    const transition = () =>
      panel.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          duration: style.transitionDuration,
          property: style.transitionProperty,
        };
      });

    // Both directions share one duration and one property list; a close that
    // snapped would drop the duration to 0s on the closed state.
    const closed = await transition();
    await page.locator(".cs-mobile-toc__bar").click();
    await expect
      .poll(async () => (await panel.evaluate((node) => getComputedStyle(node).opacity)))
      .toBe("1");
    const open = await transition();

    expect(closed.duration).toBe(open.duration);
    expect(closed.property).toBe(open.property);
    expect(closed.duration).toContain("0.32s");
    expect(closed.property).toContain("opacity");
    expect(closed.property).toContain("transform");
  });

  test("hero copy and collage do not overlap", async ({ page }) => {
    await page.goto("/");

    const collisions = await page.evaluate(() => {
      const text = document.querySelector(".hero-text")!.getBoundingClientRect();
      const cta = document.querySelector(".hero-cta")!.getBoundingClientRect();
      const hits: string[] = [];

      for (const photo of document.querySelectorAll(".hero-photo")) {
        const box = photo.getBoundingClientRect();
        if (box.width === 0) {
          continue;
        }
        const overlapX =
          Math.min(text.right, box.right) - Math.max(text.left, box.left);
        const overlapY =
          Math.min(cta.bottom, box.bottom) - Math.max(text.top, box.top);
        if (overlapX > 4 && overlapY > 4) {
          hits.push(photo.className);
        }
      }

      return hits;
    });

    expect(collisions).toEqual([]);
  });

  test("challenge cards keep their tilt instead of squaring up", async ({
    page,
  }) => {
    await page.goto(DSAI);
    await page.locator("#challenge .cs-cards").scrollIntoViewIfNeeded();

    const cards = await page.evaluate(() =>
      [...document.querySelectorAll("#challenge .cs-cards__item")].map((node) => {
        const box = node.getBoundingClientRect();
        return {
          transform: getComputedStyle(node).transform,
          left: box.left,
          right: box.right,
        };
      }),
    );

    // The dashboard deck keeps its ±4° tilt at this width, and so does DSAI.
    expect(cards).toHaveLength(3);
    expect(cards[0].transform).not.toBe("none");
    expect(cards[1].transform).toBe("none");
    expect(cards[2].transform).not.toBe("none");

    // The rotated corners stay inside the viewport rather than overflowing.
    const viewport = await page.evaluate(() => window.innerWidth);
    for (const card of cards) {
      expect(card.left).toBeGreaterThanOrEqual(0);
      expect(card.right).toBeLessThanOrEqual(viewport + 1);
    }
  });

  test("the DSAI hero illustration stays centred at this width", async ({
    page,
  }) => {
    await page.goto(DSAI);

    const geometry = await page.evaluate(() => {
      const box = document
        .querySelector(".cs-hero__media--dsai")!
        .getBoundingClientRect();
      return {
        center: box.left + box.width / 2,
        viewport: window.innerWidth / 2,
      };
    });

    // The desktop rule nudged the artwork 85px; on mobile it must be centred.
    expect(Math.abs(geometry.center - geometry.viewport)).toBeLessThanOrEqual(2);
  });

  test("the DSAI hero collage clears the navbar and the table of contents", async ({
    page,
  }) => {
    await page.goto(DSAI);

    // The intro rises the parts from the hero's bottom edge; measuring before
    // it settles reads the mid-flight position, not the layout. Wait until
    // the cleared transforms park each part (opacity 1, no transform).
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.querySelectorAll(".cs-hero__part")].every(
            (node) =>
              getComputedStyle(node).transform === "none" &&
              Number(getComputedStyle(node).opacity) === 1,
          ),
        ),
      )
      .toBe(true);

    const gaps = await page.evaluate(() => {
      const navbar = document.querySelector(".site-header")!.getBoundingClientRect();
      const parts = [...document.querySelectorAll(".cs-hero__part")].map((node) =>
        node.getBoundingClientRect(),
      );
      const toc = document
        .querySelector(".cs-mobile-toc")!
        .getBoundingClientRect();
      const top = Math.min(...parts.map((box) => box.top));
      const bottom = Math.max(...parts.map((box) => box.bottom));
      return {
        navbar: Math.round(top - navbar.bottom),
        below: Math.round(toc.top - bottom),
      };
    });

    // The shared 72px padding sits under the 80px navbar, so the collage used
    // to start just 8px in and end 18px above the table of contents.
    expect(gaps.navbar, "collage to navbar").toBeGreaterThanOrEqual(24);
    expect(gaps.below, "collage to table of contents").toBeGreaterThanOrEqual(32);
  });
});
