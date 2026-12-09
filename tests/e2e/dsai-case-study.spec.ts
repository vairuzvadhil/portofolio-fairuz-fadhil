import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./support/geometry";

const TOC_LABELS = [
  "Project Origin",
  "Challenge",
  "The Contextual Gap",
  "The Key Insight",
  "Defining the Solution",
  "Data Sanitation",
  "Variable Architecture",
  "Data Extraction",
  "Context Documentation",
  "AI-Ready Design System",
  "Key Learnings",
];

const SECTION_IDS = [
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
];

test("DSAI case study presents the narrative and table of content", async ({
  page,
  isMobile,
}) => {
  await page.goto("/works/hukomonline-dsai");

  await expect(page).toHaveTitle(
    /Turning a Design System into Something AI Could Understand/,
  );
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Turning a Design System into Something AI Could Understand",
    }),
  ).toBeVisible();

  await expect(page.locator(".cs-eyebrow")).toHaveText("HUKUMONLINE.COM");
  await expect(page.locator("#project-origin-title")).toHaveText(
    "Can AI Handle Our Design System?",
  );
  await expect(page.locator("#data-sanitation-title")).toHaveText(
    "Audit & Token Mapping",
  );

  if (isMobile) {
    await expect(page.locator(".cs-toc")).toBeHidden();
  } else {
    const toc = page.getByRole("complementary", { name: "Table of Content" });
    await expect(toc).toBeVisible();
    await expect(toc.getByRole("link")).toHaveCount(TOC_LABELS.length);

    for (const label of TOC_LABELS) {
      await expect(toc.getByRole("link", { name: label })).toBeVisible();
    }
  }
});

test("DSAI renders every section with an anchor target", async ({ page }) => {
  await page.goto("/works/hukomonline-dsai");

  await expect(page.locator(".cs-section")).toHaveCount(SECTION_IDS.length);

  for (const id of SECTION_IDS) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("DSAI meta block reports role, timeline, team, and tools", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const meta = page.locator(".cs-meta__item");
  await expect(meta).toHaveCount(4);
  await expect(meta.getByText("Product Designer", { exact: true })).toBeVisible();
  await expect(meta.getByText("March - May 2026")).toBeVisible();
  await expect(meta.getByText("Hendra Sasmerta")).toBeVisible();
  await expect(meta.getByText("Figma Design", { exact: true })).toBeVisible();

  await expect(page.locator(".cs-stat__value")).toHaveText("85%");
});

test("DSAI videos ship with a poster at their published paths", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const sources = await page
    .locator(".cs-shot__media video, .cs-panel__media video")
    .evaluateAll((nodes) =>
      nodes.map((node) => ({
        src: node.getAttribute("src"),
        poster: node.getAttribute("poster"),
      })),
    );

  expect(sources.length).toBe(10);

  for (const { src, poster } of sources) {
    expect(src).toMatch(/^\/asset\/studycase\/dsai\/.+\.mp4$/);
    expect(poster).toMatch(/^\/asset\/studycase\/dsai\/.+\.png$/);

    const video = await page.request.head(src!);
    expect(video.ok()).toBe(true);
    expect(video.headers()["content-type"]).toContain("video/mp4");

    const image = await page.request.head(poster!);
    expect(image.ok()).toBe(true);
    expect(image.headers()["content-type"]).toContain("image/png");
  }
});

test("DSAI AI-Ready section stacks its three panels with captions", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const panels = page.locator("#ai-ready-design-system .cs-panel");
  await expect(panels).toHaveCount(3);

  await expect(panels.nth(0)).toContainText("Prompt to Interface");
  await expect(panels.nth(1)).toContainText("Token-Driven Implementation");
  await expect(panels.nth(2)).toContainText("Component Catalog Translation");

  await expect(panels.nth(1).locator("img")).toHaveAttribute(
    "alt",
    /CSS custom properties/,
  );
});

test("DSAI next work points back to the Cazbox case study", async ({ page }) => {
  await page.goto("/works/hukomonline-dsai");

  const next = page.getByRole("link", { name: /Next Work/ });
  await expect(next).toHaveAttribute("href", "/works/cazbox-supply-management");
  await expect(next).toContainText(
    "Solving Operational Friction Across Three Different Teams",
  );

  // The thumbnail is the Cazbox dashboard, not the DSAI component sampler.
  await expect(next.locator("img")).toHaveAttribute(
    "src",
    /works-dashboard\.png/,
  );
});

test("next work wraps its preview in a panel inside a darker band", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const geometry = await page.evaluate(() => {
    const band = document.querySelector(".cs-next")!;
    const media = document.querySelector(".cs-next__media")!;
    const inner = media.querySelector(":scope > span")!;
    const img = media.querySelector("img")!;
    const bandBox = band.getBoundingClientRect();
    const mediaBox = media.getBoundingClientRect();
    const imgBox = img.getBoundingClientRect();
    return {
      bandBg: getComputedStyle(band).backgroundColor,
      mediaBg: getComputedStyle(media).backgroundColor,
      mediaKind: inner.className,
      panelRatio: mediaBox.width / mediaBox.height,
      bottomGap: mediaBox.bottom - imgBox.bottom,
      insideBand:
        mediaBox.left >= bandBox.left && mediaBox.right <= bandBox.right,
    };
  });

  // Figma Frame 210: a neutral-12 band holds a neutral-11 panel that frames
  // the preview. Same fill for both would make the panel invisible.
  expect(geometry.bandBg).toBe("rgb(20, 20, 20)");
  expect(geometry.mediaBg).toBe("rgb(50, 50, 50)");
  expect(geometry.panelRatio).toBeCloseTo(488 / 316, 2);
  expect(geometry.insideBand).toBe(true);
  // The preview reuses the beranda/works `.media-*` rule, so the dashboard is
  // flushed to the panel bottom like a project card — not centred by padding.
  expect(geometry.mediaKind).toBe("media-dashboard");
  expect(Math.abs(geometry.bottomGap)).toBeLessThanOrEqual(1);
});

test("DSAI hero gathers six components instead of the sampler image", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  await expect(page.locator(".cs-hero__part")).toHaveCount(6);
  await expect(page.locator('.cs-hero img[src*="works-dsai"]')).toHaveCount(0);

  const sources = await page
    .locator(".cs-hero__part img")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("src")));

  expect(sources).toHaveLength(6);
  for (const src of sources) {
    // Next's optimizer rewrites the path, so match the encoded filename.
    expect(src).toMatch(
      /hero-preview%2F(label|button-primary|button-secondary|chip|tooltip|input)-preview\.png/,
    );
  }
});

test("DSAI hero collage clips at the hero edge, not the media box", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const geometry = await page.evaluate(() => {
    const hero = document.querySelector(".cs-hero")!;
    const media = document.querySelector(".cs-hero__media--dsai")!;
    return {
      mediaOverflow: getComputedStyle(media).overflow,
      heroOverflow: getComputedStyle(hero).overflow,
      heroBottom: hero.getBoundingClientRect().bottom,
      mediaBottom: media.getBoundingClientRect().bottom,
    };
  });

  // The media box ends 104px above the hero's bottom edge (the hero keeps its
  // padding), so clipping at the media box sliced the rise mid-gradient on
  // desktop. The hero owns the clip boundary instead.
  expect(geometry.mediaOverflow).toBe("visible");
  expect(geometry.heroOverflow).toBe("hidden");
  expect(geometry.heroBottom - geometry.mediaBottom).toBeGreaterThan(80);
});

test("DSAI route overrides survive any stylesheet order", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  // The route sheet and the shared `app/works/case-study.css` ship in separate
  // CSS chunks. A route override that merely ties the shared rule on
  // specificity loses whenever the browser inserts the shared chunk last —
  // the hero media grew from 624 to 895px that way. Re-inserting each sheet at
  // the end of <head> simulates that order; the geometry must not move.
  const measure = () =>
    page.evaluate(() => {
      const media = document
        .querySelector(".cs-hero__media--dsai")!
        .getBoundingClientRect();
      const hero = getComputedStyle(document.querySelector(".cs-hero")!);
      return {
        mediaWidth: Math.round(media.width),
        padTop: Number.parseFloat(hero.paddingTop),
        padBottom: Number.parseFloat(hero.paddingBottom),
      };
    });

  const baseline = await measure();
  expect(baseline.mediaWidth).toBe(624);

  const sheets = await page.evaluate(
    () => document.querySelectorAll('link[rel="stylesheet"]').length,
  );
  for (let index = 0; index < sheets; index += 1) {
    await page.goto("/works/hukomonline-dsai");
    await page.evaluate((i) => {
      const link = document.querySelectorAll('link[rel="stylesheet"]')[i];
      document.head.appendChild(link);
    }, index);

    const after = await measure();
    expect(
      after.mediaWidth,
      `hero width with stylesheet ${index} last`,
    ).toBe(624);
    expect(after.padTop, `hero padding-top with stylesheet ${index} last`).toBe(
      212,
    );
    expect(
      after.padBottom,
      `hero padding-bottom with stylesheet ${index} last`,
    ).toBe(104);
  }
});

test("DSAI hero illustration sits centred at every width", async ({ page }) => {
  for (const width of [1440, 1280, 1100]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/works/hukomonline-dsai");

    const geometry = await page.evaluate(() => {
      const box = document
        .querySelector(".cs-hero__media--dsai")!
        .getBoundingClientRect();
      return {
        center: box.left + box.width / 2,
        viewport: window.innerWidth / 2,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      };
    });

    // No fixed nudge: the artwork is centred on the canvas at any width.
    expect(
      Math.abs(geometry.center - geometry.viewport),
      `hero centre at ${width}px`,
    ).toBeLessThanOrEqual(2);
    expect(geometry.overflow, `hero overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test("DSAI hero stays visible with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/works/hukomonline-dsai");

  const parts = page.locator(".cs-hero__part");
  await expect(parts).toHaveCount(6);

  const styles = await parts.evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      return {
        opacity: Number(getComputedStyle(node).opacity),
        visibility: getComputedStyle(node).visibility,
        width: rect.width,
      };
    }),
  );
  for (const style of styles) {
    expect(style.opacity).toBe(1);
    expect(style.visibility).toBe("visible");
    expect(style.width).toBeGreaterThan(0);
  }
});

test("DSAI team names are underlined and carry a role tooltip", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const members = page.locator(".cs-meta__member");
  await expect(members).toHaveCount(2);
  await expect(members.nth(0)).toHaveText("Hendra Sasmerta");
  await expect(members.nth(1)).toHaveText("Rangga Pradipta");

  const decorations = await members.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).textDecorationLine),
  );
  for (const decoration of decorations) {
    expect(decoration).toContain("underline");
  }

  // Hovering a name reveals its role beside the cursor, name over role.
  await members.nth(0).hover();
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  await expect(tooltip.locator(".cs-team-tooltip__name")).toHaveText(
    "Hendra Sasmerta",
  );
  await expect(tooltip.locator(".cs-team-tooltip__role")).toHaveText(
    "Lead Product Designer",
  );

  const stacked = await tooltip.evaluate((node) => {
    const name = node.querySelector(".cs-team-tooltip__name")!;
    const role = node.querySelector(".cs-team-tooltip__role")!;
    return {
      nameTop: name.getBoundingClientRect().top,
      roleTop: role.getBoundingClientRect().top,
    };
  });
  expect(stacked.nameTop).toBeLessThan(stacked.roleTop);
});

test("DSAI challenge cards match the Figma cards", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const cards = page.locator("#challenge .cs-cards__item");
  await expect(cards).toHaveCount(3);

  const styles = await cards.evaluateAll((nodes) =>
    nodes.map((node) => ({
      background: getComputedStyle(node).backgroundColor,
      radius: getComputedStyle(node).borderTopLeftRadius,
    })),
  );
  for (const style of styles) {
    expect(style.background).toBe("rgb(255, 252, 221)");
    expect(style.radius).toBe("24px");
  }

  // The outer tiles tilt ±4°, the middle one stays square.
  const transforms = await cards.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).transform),
  );
  expect(transforms[0]).not.toBe("none");
  expect(transforms[1]).toBe("none");
  expect(transforms[2]).not.toBe("none");

  const title = await page
    .locator("#challenge .cs-cards__title")
    .first()
    .evaluate((node) => getComputedStyle(node).color);
  const body = await page
    .locator("#challenge .cs-cards__body")
    .first()
    .evaluate((node) => getComputedStyle(node).color);
  // Resolve the token rather than pinning a hex, so retuning the palette does
  // not silently break this test.
  const secondary = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--color-text-secondary)";
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  expect(title).toBe(secondary);
  expect(body).toBe("rgb(115, 82, 0)");
});

test("DSAI lede is centred above the question", async ({ page }) => {
  await page.goto("/works/hukomonline-dsai");

  const lede = page.locator("#challenge .cs-question-lede");
  await expect(lede).toHaveText("This led me to question:");

  const style = await lede.evaluate((node) => {
    const computed = getComputedStyle(node);
    return {
      align: computed.textAlign,
      color: computed.color,
      weight: computed.fontWeight,
    };
  });

  expect(style.align).toBe("center");
  const secondary = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--color-text-secondary)";
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  expect(style.color).toBe(secondary);
  expect(style.weight).toBe("400");
});

test("DSAI How-Might-We question sits on its own panel", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works/hukomonline-dsai");

  const hmw = page.locator("#defining-the-solution .cs-question--hmw");
  const style = await hmw.evaluate((node) => {
    const computed = getComputedStyle(node);
    const rect = node.getBoundingClientRect();
    return {
      background: computed.backgroundColor,
      radius: computed.borderTopLeftRadius,
      padding: computed.padding,
      width: Math.round(rect.width),
    };
  });

  expect(style.background).toBe("rgb(246, 246, 246)");
  expect(style.radius).toBe("24px");
  expect(style.padding).toBe("44px");
  // 793px prose panel at the 1440 column.
  expect(Math.abs(style.width - 793)).toBeLessThanOrEqual(2);
});

test("DSAI context documentation stills use the new assets and surfaces", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const frames = page.locator("#context-documentation .cs-stills__frame");
  await expect(frames).toHaveCount(2);

  const first = frames.nth(0);
  await expect(first.locator("img")).toHaveAttribute(
    "src",
    /designtoken\.png/,
  );
  const second = frames.nth(1);
  await expect(second.locator("img")).toHaveAttribute("src", /designMD\.png/);

  const backgrounds = await frames.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).backgroundColor),
  );
  expect(backgrounds[0]).toBe("rgb(50, 50, 50)");
  expect(backgrounds[1]).toBe("rgb(246, 246, 246)");

  for (const asset of ["designtoken.png", "designMD.png"]) {
    const response = await page.request.head(
      `/asset/studycase/dsai/${asset}`,
    );
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
  }
});

test("DSAI Token-Driven panel keeps the asset inside its surface", async ({
  page,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const panel = page.locator(".cs-panel__media--overhang");
  await expect(panel).toHaveCount(1);

  const geometry = await panel.evaluate((node) => {
    const box = node.getBoundingClientRect();
    const img = node.querySelector("img")!.getBoundingClientRect();
    return {
      box: { top: box.top, width: Math.round(box.width) },
      img: { top: img.top, width: Math.round(img.width), left: img.left },
      boxLeft: box.left,
    };
  });

  // The asset is inset 32px inside the 996-wide surface, flush to its top.
  expect(geometry.img.left - geometry.boxLeft).toBeGreaterThanOrEqual(31);
  expect(geometry.img.width).toBeLessThan(geometry.box.width);
  expect(Math.abs(geometry.img.top - geometry.box.top)).toBeLessThanOrEqual(1);

  await expectNoHorizontalOverflow(page);
});

test("DSAI data-sanitation conclusion reads semibold above its findings", async ({
  page,
  isMobile,
}) => {
  await page.goto("/works/hukomonline-dsai");

  const conclusion = page.locator("#data-sanitation > p.cs-body--strong");
  await expect(conclusion).toHaveCount(1);
  await expect(conclusion).toContainText("This made it easier to group elements");

  const info = await conclusion.evaluate((node) => {
    const s = getComputedStyle(node);
    const sib = node.nextElementSibling as HTMLElement | null;
    return {
      weight: s.fontWeight,
      color: s.color,
      nextWeight: sib ? getComputedStyle(sib).fontWeight : null,
      nextText: sib ? sib.textContent?.slice(0, 22) : null,
      gap: sib
        ? Math.round(
            sib.getBoundingClientRect().top - node.getBoundingClientRect().bottom,
          )
        : null,
    };
  });

  const strongColor = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--color-text-strong)";
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });

  expect(info.weight).toBe("600");
  expect(info.color).toBe(strongColor);
  // The findings that follow stay the ordinary secondary paragraph.
  expect(info.nextText).toContain("During the audit");
  expect(info.nextWeight).toBe("400");

  if (isMobile) {
    // One narrative: a clear beat between statement and findings, but far
    // short of the 152px desktop gap that split them into separate blocks.
    expect(info.gap).toBeGreaterThanOrEqual(80);
    expect(info.gap).toBeLessThanOrEqual(96);
  } else {
    expect(Math.abs((info.gap ?? 0) - 152)).toBeLessThanOrEqual(2);
  }
});

test("DSAI case study does not overflow horizontally", async ({ page }) => {
  await page.goto("/works/hukomonline-dsai");

  await expectNoHorizontalOverflow(page);
});

// Figma defines a fixed type ramp — 12/18, 16/24, 20/32, 24/36, 32/48, 36/54,
// 44/66, 62/93 — plus two deliberate deviations the case-study sheet documents
// (the Cazbox deck line and the hero gradient headline). Any other size/leading
// pair is off-scale and must not appear.
const FIGMA_TYPE_SCALE = new Set([
  "12/18", "16/24", "20/32", "24/36", "32/48", "36/54", "44/66", "62/93",
]);

for (const width of [1440, 390]) {
  test(`DSAI type stays on the Figma ramp at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/works/hukomonline-dsai");

    const pairs = await page.evaluate(() => {
      const out: { sel: string; size: string; lh: string; weight: string }[] = [];
      for (const el of document.querySelectorAll("#data-sanitation *, #challenge *")) {
        if (el.children.length > 0 || !el.textContent?.trim()) continue;
        const s = getComputedStyle(el);
        out.push({
          sel: el.className || el.tagName,
          size: s.fontSize,
          lh: s.lineHeight,
          weight: s.fontWeight,
        });
      }
      return out;
    });

    const offScale = pairs
      .map((p) => `${parseFloat(p.size)}/${parseFloat(p.lh)}`)
      .filter((pair) => !FIGMA_TYPE_SCALE.has(pair));

    expect(offScale).toEqual([]);
  });
}
