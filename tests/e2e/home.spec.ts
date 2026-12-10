import { expect, test } from "@playwright/test";
import { homeContent } from "../../components/home-content";
import { projects } from "../../components/works-data";
import { expectNoHorizontalOverflow } from "./support/geometry";

const caseStudyProject = projects.find(
  (project) => project.featured && project.hasCaseStudy,
);

if (!caseStudyProject) {
  throw new Error("Catalog needs at least one featured project with a case study");
}

const caseStudy = caseStudyProject;

test("homepage introduces the positioning and selected works", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Fairuz Fadhil — Product Designer");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Designing products with curiosity/,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Selected Works" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(3);
  await expect(page.getByText("85%")).toBeVisible();
});

test("hero offers a shortcut to the selected works", async ({ page }) => {
  await page.goto("/");

  const cta = page.getByRole("link", { name: "View selected works" });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute("href", "/works");
});

test("homepage copy comes from the content model", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator(".hero-eyebrow")).toHaveText(
    homeContent.hero.eyebrow,
  );
  const headline = page.locator("h1");
  for (const line of homeContent.hero.headlineLines) {
    await expect(headline).toContainText(line);
  }
  await expect(page.locator(".hero-cta")).toHaveText(
    homeContent.hero.cta.label,
  );
  await expect(page.locator(".about-lead")).toHaveText(homeContent.about.lead);
  await expect(page.locator(".about-body")).toHaveText(
    homeContent.about.body,
  );
  await expect(page.locator(".about-cta")).toHaveText(
    homeContent.about.cta.label,
  );
  await expect(page.locator(".works-title")).toHaveText(
    homeContent.worksTitle,
  );
});

test("selected works only show featured projects, in order", async ({
  page,
}) => {
  await page.goto("/");

  const featured = projects
    .filter((project) => project.featured)
    .slice(0, 3)
    .sort((a, b) => a.order - b.order);

  const titles = page.locator(".works .work-title");
  await expect(titles).toHaveCount(featured.length);
  await expect(titles).toHaveText(
    featured.map((project) => project.cardTitle),
  );
});

test("every published selected work opens its case study", async ({ page }) => {
  await page.goto("/");

  const linked = projects.filter(
    (project) => project.featured && project.hasCaseStudy,
  );

  for (const project of linked) {
    await expect(
      page.getByRole("link", { name: project.cardTitle }),
    ).toHaveAttribute("href", `/works/${project.slug}`);
  }
});

test("a selected-work card opens the case study from its media", async ({
  page,
}) => {
  await page.goto("/");

  const media = page
    .locator(".works .work-row", { hasText: caseStudy.cardTitle })
    .locator(".work-media");

  await media.scrollIntoViewIfNeeded();

  const box = await media.boundingBox();

  if (!box) {
    throw new Error("Selected-work media has no layout box");
  }

  const hit = await page.evaluate(
    ({ x, y }) => {
      const element = document.elementFromPoint(x, y);
      return element?.closest("a")?.getAttribute("href") ?? null;
    },
    { x: box.x + 100, y: box.y + 100 },
  );

  expect(hit).toBe(`/works/${caseStudy.slug}`);
});

test("selected-work links are keyboard focusable", async ({ page }) => {
  await page.goto("/");

  const link = page.getByRole("link", { name: caseStudy.cardTitle });
  await link.focus();

  const outline = await link.evaluate((element) => {
    const style = getComputedStyle(element);
    return { width: style.outlineWidth, style: style.outlineStyle };
  });

  expect(outline.style).not.toBe("none");
  expect(Number.parseFloat(outline.width)).toBeGreaterThan(0);
});

test("hero collage paints immediately without scrolling", async ({ page }) => {
  await page.goto("/");

  // The plates are visible on first paint — no hidden pre-state, no waiting for
  // a scroll before the collage appears.
  await expect
    .poll(() =>
      page.$$eval(".hero-photo", (els) =>
        els.map((el) => ({
          opacity: Number.parseFloat(getComputedStyle(el).opacity),
          width: el.getBoundingClientRect().width,
        })),
      ),
    )
    .toEqual(
      expect.arrayContaining(
        homeContent.hero.photos.map(() => ({
          opacity: 1,
          width: expect.any(Number),
        })),
      ),
    );

  const sizes = await page.$$eval(".hero-photo", (els) =>
    els.map((el) => el.getBoundingClientRect().width),
  );

  expect(sizes).toHaveLength(homeContent.hero.photos.length);
  expect(sizes.every((width) => width > 0)).toBe(true);
});

test("each hero number sits inside its own plate", async ({ page }) => {
  await page.goto("/");

  const mislaid = await page.$$eval(".hero-photo", (els) =>
    els
      .filter((el) => {
        const index = el.querySelector(".hero-photo__index");
        if (!index) {
          return false;
        }
        const plate = el.getBoundingClientRect();
        const label = index.getBoundingClientRect();
        return (
          label.top < plate.top - 1 ||
          label.left < plate.left - 1 ||
          label.right > plate.right + 1 ||
          label.bottom > plate.bottom + 1
        );
      })
      .map((el) => el.getAttribute("data-hero-plate")),
  );

  expect(mislaid).toEqual([]);
});

test("hero CTA is a plain fill with no outline", async ({ page }) => {
  await page.goto("/");

  const border = await page
    .locator(".hero-cta")
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        width: Number.parseFloat(style.borderTopWidth),
        style: style.borderTopStyle,
      };
    });

  expect(border.width).toBe(0);
});

test("hero collage rolls away one by one", async ({ page }) => {
  await page.goto("/");

  // The stage is pinned for (hero height − one viewport); the exit scrubs across
  // that travel. A third of the way in, the plates are at very different points
  // of their exit: some have already gone while others have barely moved. A
  // grouped exit would move them together, so the spread would be near zero.
  await page.evaluate(() => {
    const hero = document.querySelector(".hero")!;
    const travel = hero.getBoundingClientRect().height - window.innerHeight;
    window.scrollTo(0, travel * 0.35);
  });

  await expect
    .poll(
      () =>
        page.$$eval(".hero-photo", (els) => {
          const opacities = els.map((el) =>
            Number.parseFloat(getComputedStyle(el).opacity),
          );
          return Math.max(...opacities) - Math.min(...opacities);
        }),
      { timeout: 4000 },
    )
    .toBeGreaterThan(0.4);
});

test("plate 05 passes in front of the pinned copy as it leaves", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  /* 05 sits below the copy and is the only plate that rises through the copy
     band on its way out. Rather than pin the exact scrub fraction (the timeline
     gained a hold at the end, so every fraction moved), walk the pinned travel
     and require the overlap to happen somewhere: at some scroll position the
     plate must be the topmost layer at the copy's centre. */
  const overlap = await page.evaluate(async () => {
    const hero = document.querySelector(".hero")!;
    const travel = hero.getBoundingClientRect().height - window.innerHeight;
    const plate = document.querySelector('[data-hero-plate="e"]')!;
    const text = document.querySelector(".hero-text")!;

    const twoFrames = () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );

    for (let fraction = 0.2; fraction <= 0.8; fraction += 0.02) {
      window.scrollTo(0, travel * fraction);
      await twoFrames();

      const box = plate.getBoundingClientRect();
      const band = text.getBoundingClientRect();
      const topmost = document
        .elementFromPoint(box.left + box.width / 2, band.top + band.height / 2)
        ?.closest("[data-hero-plate]");

      if (topmost?.getAttribute("data-hero-plate") === "e") {
        return Number(fraction.toFixed(2));
      }
    }

    return null;
  });

  expect(
    overlap,
    "plate 05 must cross the copy band while the hero is pinned",
  ).not.toBeNull();
});

test("hero copy stays pinned while the plates leave", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");

  const textTop = () =>
    page.evaluate(() =>
      Math.round(document.querySelector(".hero-text")!.getBoundingClientRect().top),
    );

  const atRest = await textTop();

  if (isMobile) {
    // A phone has no pinned stage: the copy belongs to the flow and scrolls
    // away while the plates are revealed below it.
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5));
    await page.waitForTimeout(200);
    expect(await textTop()).toBeLessThan(atRest - 100);
    return;
  }

  // Scrolling through the pinned travel must not move the copy: it holds still
  // while the plates roll away around it.
  await page.evaluate(() => {
    const hero = document.querySelector(".hero")!;
    const travel = hero.getBoundingClientRect().height - window.innerHeight;
    window.scrollTo(0, travel * 0.5);
  });
  await page.waitForTimeout(300);

  expect(Math.abs((await textTop()) - atRest)).toBeLessThanOrEqual(1);
});

test("hero collage clears before the surface turns white", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");

  const background = () =>
    page.evaluate(
      () =>
        getComputedStyle(document.querySelector(".hero") as Element)
          .backgroundColor,
    );

  if (isMobile) {
    /* A phone reveals the plates instead of rolling them away, so nothing fades
       out — the surface whitens only once the last plate has left the top of the
       screen, and the hero's trailing padding then holds it before About. */
    const noteBottom = await page.evaluate(() => {
      const note = document.querySelector(".hero-photo--note")!;
      return note.getBoundingClientRect().bottom + window.scrollY;
    });

    await page.evaluate((y) => window.scrollTo(0, y), noteBottom - 120);
    await page.waitForTimeout(300);
    expect(await background()).not.toBe("rgb(255, 255, 255)");

    await page.evaluate((y) => window.scrollTo(0, y), noteBottom + 260);
    await expect.poll(background).toBe("rgb(255, 255, 255)");
    return;
  }

  const travel = await page.evaluate(() => {
    const hero = document.querySelector(".hero")!;
    return hero.getBoundingClientRect().height - window.innerHeight;
  });

  // Every plate has left well before the colour change: park where the last
  // plate has just gone but the surface has not turned light yet.
  await page.evaluate((target) => {
    window.scrollTo(0, target);
  }, travel * 0.72);

  await expect
    .poll(
      () =>
        page.$$eval(".hero-photo", (els) =>
          Math.max(
            ...els.map((el) => Number.parseFloat(getComputedStyle(el).opacity)),
          ),
        ),
      { timeout: 4000 },
    )
    .toBeLessThan(0.1);

  const midway = await page.evaluate(() => ({
    heroBackground: getComputedStyle(
      document.querySelector(".hero") as Element,
    ).backgroundColor,
  }));

  // Every plate has gone, but the surface has not turned light yet.
  expect(midway.heroBackground).not.toBe("rgb(255, 255, 255)");

  // By the end of the pinned travel the surface is white and the copy has
  // inverted with it — the transition the reference plays.
  await page.evaluate((target) => {
    window.scrollTo(0, target);
  }, travel);

  await expect
    .poll(() =>
      page.evaluate(
        () =>
          getComputedStyle(document.querySelector(".hero") as Element)
            .backgroundColor,
      ),
    )
    .toBe("rgb(255, 255, 255)");

  await expect
    .poll(() =>
      page.evaluate(
        () =>
          getComputedStyle(document.querySelector(".hero-headline") as Element)
            .color,
      ),
    )
    .toBe("rgb(50, 50, 50)");
});

test("the About panel does not cut across the hero copy", async ({ page }) => {
  await page.goto("/");

  const edges = await page.evaluate(() => {
    const hero = document.querySelector(".hero")!;
    const stage = document.querySelector(".hero-stage")!;
    const about = document.querySelector(".about")!;
    const text = document.querySelector(".hero-text")!;
    return {
      heroBottom: hero.getBoundingClientRect().bottom,
      stageBottom: stage.getBoundingClientRect().bottom,
      aboutTop: about.getBoundingClientRect().top,
      textBottom: text.getBoundingClientRect().bottom,
    };
  });

  // The stage is one viewport tall and About starts where the hero runway ends,
  // so About can never slide up over the pinned copy and slice through it.
  expect(edges.aboutTop).toBeGreaterThanOrEqual(edges.stageBottom - 1);
  expect(edges.textBottom).toBeLessThanOrEqual(edges.stageBottom + 1);
});

test("hero keeps all six plates inside its canvas at a short phone height", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const clipped = await page.evaluate(() => {
    const hero = document.querySelector(".hero")!.getBoundingClientRect();
    return [...document.querySelectorAll(".hero-photo")]
      .filter((el) => {
        const box = el.getBoundingClientRect();
        return (
          box.width === 0 ||
          box.top < hero.top - 1 ||
          box.bottom > hero.bottom + 1
        );
      })
      .map((el) => el.getAttribute("data-hero-plate"));
  });

  expect(clipped).toEqual([]);
});

test("hero scales every plate from one unit, so Figma's size order survives", async ({
  page,
}) => {
  // The plates are not sized one by one: each is its Figma frame width times the
  // shared `--hero-u`. So at any viewport every plate's width divided by its Figma
  // width must give the same scale, and the file's hierarchy — 04 and 05 largest,
  // 03 smallest — must still read in that order.
  const FIGMA = { a: 183, b: 146, c: 80, d: 185, e: 185, note: 139 };
  const unitScale: Record<number, number> = {};

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1280, height: 800 },
    { width: 1024, height: 768 },
    { width: 834, height: 1112 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 800 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const widths = await page.evaluate(() =>
      Object.fromEntries(
        [...document.querySelectorAll(".hero-photo")].map((el) => [
          el.getAttribute("data-hero-plate"),
          el.getBoundingClientRect().width,
        ]),
      ),
    );

    const scales = Object.entries(FIGMA).map(([id, figma]) => ({
      id,
      scale: widths[id as keyof typeof widths] / figma,
    }));

    // One shared unit: every plate resolves to the same scale within 2%. Phones
    // are exempt — below 768px the plates are a flow under the copy, sized as
    // shares of the column rather than multiples of one unit.
    if (viewport.width >= 768) {
      for (const { id, scale } of scales) {
        expect(
          Math.abs(scale - scales[0].scale) / scales[0].scale,
          `at ${viewport.width}px plate ${id} uses a different scale than plate a`,
        ).toBeLessThan(0.02);
      }

      // Never larger than Figma, and always a usable size.
      expect(scales[0].scale).toBeLessThanOrEqual(1.01);
      expect(scales[0].scale).toBeGreaterThan(0.2);
      unitScale[viewport.width] = scales[0].scale;
    }

    // The file's order holds everywhere: 04 and 05 are the widest, 03 the
    // narrowest.
    expect(widths.d).toBeGreaterThan(widths.a);
    expect(widths.e).toBeGreaterThan(widths.a);
    expect(widths.a).toBeGreaterThan(widths.b);
    expect(widths.b).toBeGreaterThan(widths.c);
  }

  // A phone landing shows the copy alone: the collage starts below the fold so
  // the plates are discovered by scrolling instead of piled under the headline.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const platesOnFirstScreen = await page.evaluate(() =>
    [...document.querySelectorAll(".hero-photo")]
      .filter((el) => el.getBoundingClientRect().top < window.innerHeight)
      .map((el) => el.getAttribute("data-hero-plate")),
  );
  expect(platesOnFirstScreen).toEqual([]);

  // The unit still does the work above the phone breakpoint: a narrow desktop
  // must be visibly smaller than a wide one.
  expect(unitScale[1024]).toBeLessThan(unitScale[1440]);
});

test("hero plate size does not step across the 1024 boundary", async ({
  page,
}) => {
  // 1023 and 1025 are one pixel apart. The layout itself changes there — plates
  // stack around a full-width copy band below, and wrap a centred 582px copy
  // above — so the sizes are not expected to match exactly. What must not happen
  // is the 2.4x collapse a per-breakpoint width table produces (the old sizing
  // went 250px → 102px here); a bounded step is what a single shared unit gives.
  const measure = async (width: number) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    return page.evaluate(() =>
      Object.fromEntries(
        [...document.querySelectorAll(".hero-photo")].map((el) => [
          el.getAttribute("data-hero-plate"),
          el.getBoundingClientRect().width,
        ]),
      ),
    );
  };

  const below = await measure(1023);
  const above = await measure(1025);

  for (const id of Object.keys(below)) {
    const a = below[id as keyof typeof below];
    const b = above[id as keyof typeof above];
    expect(
      Math.abs(a - b) / Math.max(a, b),
      `plate ${id} steps at the 1024 boundary (${a}px → ${b}px)`,
    ).toBeLessThan(0.25);
  }
});

test("hero plates never cross the layout margin or the copy", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 1024, height: 768 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const report = await page.evaluate(() => {
      const margin = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--layout-margin-inline",
        ),
      );
      const text = document.querySelector(".hero-text")!.getBoundingClientRect();
      const plates = [...document.querySelectorAll(".hero-photo")].map((el) => ({
        id: el.getAttribute("data-hero-plate"),
        box: el.getBoundingClientRect(),
      }));

      // Plates live inside the layout margin at every width.
      const outside = plates
        .filter(({ box }) => box.left < margin - 1 || box.right > window.innerWidth - margin + 1)
        .map(({ id }) => id);

      // No plate is under the copy (more than the .hero-photo__media 22px index
      // gap counts as an overlap).
      const overCopy = plates
        .filter(({ box }) => {
          const overlapX =
            Math.min(text.right, box.right) - Math.max(text.left, box.left);
          const overlapY =
            Math.min(text.bottom, box.bottom) - Math.max(text.top, box.top);
          return overlapX > 2 && overlapY > 2;
        })
        .map(({ id }) => id);

      // Plates keep their own cells: no two of them overlap either.
      const collisions: string[] = [];
      for (let i = 0; i < plates.length; i += 1) {
        for (let j = i + 1; j < plates.length; j += 1) {
          const a = plates[i].box;
          const b = plates[j].box;
          const overlapX =
            Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const overlapY =
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (overlapX > 2 && overlapY > 2) {
            collisions.push(`${plates[i].id}/${plates[j].id}`);
          }
        }
      }

      return {
        margin,
        outside,
        overCopy,
        collisions,
        innerWidth: window.innerWidth,
      };
    });

    expect(
      report.outside,
      `at ${viewport.width}x${viewport.height} plates crossed the ${report.margin}px margin`,
    ).toEqual([]);
    expect(
      report.overCopy,
      `at ${viewport.width}x${viewport.height} plates sat under the copy`,
    ).toEqual([]);
    expect(
      report.collisions,
      `at ${viewport.width}x${viewport.height} plates overlap each other`,
    ).toEqual([]);
  }
});

test("desktop collage reproduces the Figma plate offsets", async ({ page }) => {
  // Figma "Beranda" 208:60 draws a 582×228 copy block with six plates hanging off
  // it at fixed gaps. Expressed from the copy's top-left corner, in file pixels:
  // 01 sits 3px left and 233px above it, 03 607px right and 150px above, 02 308px
  // left and 99px down, 05 302px right and 332px down, 04 707px right and 350px
  // down, and the note 105px left and 534px down. The canvas is 1440 tall enough
  // to draw that at 1:1, so the offsets must match exactly.
  const FIGMA = {
    a: { dx: -3, dy: -233 },
    c: { dx: 607, dy: -150 },
    b: { dx: -308, dy: 99 },
    e: { dx: 302, dy: 332 },
    d: { dx: 707, dy: 350 },
    note: { dx: -105, dy: 534 },
  };

  // 1203 is the hero canvas height in the file, so `--hero-k` resolves to 1.
  await page.setViewportSize({ width: 1440, height: 1203 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const measured = await page.evaluate(() => {
    const copy = document.querySelector(".hero-text")!.getBoundingClientRect();
    return Object.fromEntries(
      [...document.querySelectorAll(".hero-photo")].map((el) => {
        const box = el.getBoundingClientRect();
        return [
          el.getAttribute("data-hero-plate"),
          {
            dx: Math.round(box.left - copy.left),
            dy: Math.round(box.top - copy.top),
            w: Math.round(box.width),
          },
        ];
      }),
    );
  });

  for (const [id, want] of Object.entries(FIGMA)) {
    const got = measured[id as keyof typeof measured];
    expect(got, `${id} is missing`).toBeTruthy();
    // ±2px: the file's copy block is itself 1px off the canvas centre (428 left,
    // 430 right), and the web copy is centred exactly.
    expect(Math.abs(got.dx - want.dx), `${id} horizontal offset`).toBeLessThanOrEqual(2);
    expect(Math.abs(got.dy - want.dy), `${id} vertical offset`).toBeLessThanOrEqual(2);
  }

  // Widths come straight from the frames too (173–177).
  const widths = { a: 183, c: 80, b: 146, e: 185, d: 185, note: 139 };
  for (const [id, want] of Object.entries(widths)) {
    const got = measured[id as keyof typeof measured];
    expect(Math.abs(got.w - want), `${id} width`).toBeLessThanOrEqual(2);
  }
});

test("hero collage stays centred in its band and clears the navbar", async ({
  page,
}) => {
  // The copy is no longer dead-centre: what is centred is the whole collage
  // block — 01's top through the note's bottom — and it is centred in the band
  // *below the navbar*, not the whole viewport. The file clamps plate 01 at
  // y=168 on an 80px navbar, so the plates never creep under the bar.
  for (const viewport of [
    { width: 1440, height: 1203 },
    { width: 1440, height: 900 },
    { width: 1280, height: 800 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const report = await page.evaluate(() => {
      const boxes = [...document.querySelectorAll(".hero-photo")].map((el) =>
        el.getBoundingClientRect(),
      );
      const copy = document.querySelector(".hero-text")!.getBoundingClientRect();
      const header = document.querySelector(".site-header")!.getBoundingClientRect();
      const top = Math.min(...boxes.map((b) => b.top));
      const bottom = Math.max(...boxes.map((b) => b.bottom));
      // Centre of the band that runs from the navbar's bottom edge to the
      // viewport bottom — the 8px insets at each end cancel out.
      const bandCentre = (header.bottom + window.innerHeight) / 2;
      return {
        copyY: copy.top + copy.height / 2 - window.innerHeight / 2,
        copyX: copy.left + copy.width / 2 - window.innerWidth / 2,
        blockCentre: (top + bottom) / 2 - bandCentre,
        top,
        bottom,
        headerBottom: header.bottom,
        viewport: window.innerHeight,
      };
    });

    // The block is centred within the band below the navbar, and the copy still
    // rides above the block's centre.
    expect(
      Math.abs(report.blockCentre),
      `collage block off-centre at ${viewport.height}`,
    ).toBeLessThanOrEqual(8);
    expect(
      report.copyY,
      `copy is no longer lifted above centre at ${viewport.height}`,
    ).toBeLessThan(0);
    expect(
      Math.abs(report.copyX),
      `copy is off-centre horizontally at ${viewport.width}`,
    ).toBeLessThanOrEqual(1);

    // The plates clear the navbar instead of sitting under it.
    expect(
      report.top,
      `plate 01 runs behind the navbar at ${viewport.height} (top ${report.top}, header ${report.headerBottom})`,
    ).toBeGreaterThanOrEqual(report.headerBottom + 6);

    // Nothing is clipped by the stage: the block fits the viewport it is pinned in.
    expect(report.top, `top clips at ${viewport.height}`).toBeGreaterThanOrEqual(-1);
    expect(
      report.bottom,
      `bottom clips at ${viewport.height}`,
    ).toBeLessThanOrEqual(report.viewport + 1);
  }
});

test("hero scatters the collage instead of stacking it in bands", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const tops = await page.$$eval(".hero-photo", (els) =>
    els.map((el) => Math.round(el.getBoundingClientRect().top / 10)),
  );

  // The plates sit at several distinct heights, not two ruled rows.
  expect(new Set(tops).size).toBeGreaterThanOrEqual(3);
});

test("hero reaches its settled state with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const opacities = await page.$$eval(".hero-photo", (els) =>
    els.map((el) => Number.parseFloat(getComputedStyle(el).opacity)),
  );

  // No animation means no entrance: every plate is simply there.
  expect(opacities.every((opacity) => opacity === 1)).toBe(true);
});

test("hero reserves no empty scroll when motion is off", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  // The extra height only exists to give the exit something to scrub across.
  // With no exit, leaving it there would make the reader scroll through a
  // viewport of nothing before About arrives.
  const geometry = await page.evaluate(() => {
    const plates = [...document.querySelectorAll(".hero-photo")];
    return {
      hero: document.querySelector(".hero")!.getBoundingClientRect().height,
      viewport: window.innerHeight,
      aboutTop:
        document.querySelector(".about")!.getBoundingClientRect().top +
        window.scrollY,
      platesBottom: Math.max(
        ...plates.map((el) => el.getBoundingClientRect().bottom + window.scrollY),
      ),
    };
  });

  if (isMobile) {
    /* The phone hero is a flow, so it is taller than one screen by design. What
       must not remain is the animation's trailing beat: About follows the last
       plate with only the collage's own padding between them. */
    expect(geometry.aboutTop - geometry.platesBottom).toBeLessThanOrEqual(96);
    return;
  }

  expect(Math.abs(geometry.hero - geometry.viewport)).toBeLessThanOrEqual(1);
  expect(Math.abs(geometry.aboutTop - geometry.viewport)).toBeLessThanOrEqual(1);
});

test("homepage does not overflow horizontally", async ({ page }) => {
  await page.goto("/");

  await expectNoHorizontalOverflow(page);
});
