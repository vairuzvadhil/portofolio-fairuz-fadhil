import { expect, test } from "@playwright/test";

/**
 * Principle V: reduced motion is handled per-rule, never by a global timer
 * override. Two halves have to hold at once:
 *
 *  - spatial motion (translate, rotate) is not eased at all under
 *    `prefers-reduced-motion: reduce` — the state changes instantly;
 *  - non-motion transitions (opacity, colour, background) keep their real
 *    duration, because the constitution keeps them live on purpose.
 *
 * The old global `animation-duration: 0.01ms !important` broke both: it made
 * every non-motion fade snap to 0.01ms, and it still listed `transform` among
 * the transitioned properties. Either assertion below fails against it.
 */

/** A transitioned element whose only animated property is non-motion. */
const NON_MOTION_PROBES = [
  // opacity fade only
  { name: "header surface fill", selector: ".site-header", property: "opacity" },
  // background/border/colour
  { name: "header menu button", selector: ".site-header .menu-btn", property: "background-color" },
];

/** Elements whose transition includes a spatial property, gated per-rule. */
const SPATIAL_PROBES = [
  { name: "header", selector: ".site-header" },
  { name: "mobile toc panel", selector: ".cs-mobile-toc__panel" },
  { name: "mobile toc chevron", selector: ".cs-mobile-toc__chevron" },
  { name: "menu link", selector: ".menu-link" },
];

async function readTransition(
  page: import("@playwright/test").Page,
  selector: string,
) {
  return page.locator(selector).first().evaluate((node) => {
    const computed = getComputedStyle(node as Element);
    return {
      property: computed.transitionProperty,
      duration: computed.transitionDuration,
    };
  });
}

test("spatial transitions are not eased under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/works/hukomonline-dsai");

  for (const probe of SPATIAL_PROBES) {
    if ((await page.locator(probe.selector).count()) === 0) {
      // Mobile-only element on a desktop viewport: nothing to assert.
      continue;
    }

    const { property } = await readTransition(page, probe.selector);

    // `transform` must not be in the property list, so the spatial change is
    // instant instead of eased. Against the old global override the list still
    // contained `transform` (the override changed only the duration), so this
    // assertion is what fails there.
    expect(property, probe.name).not.toContain("transform");
  }
});

test("non-motion transitions keep a real duration under reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/works/hukomonline-dsai");

  for (const probe of NON_MOTION_PROBES) {
    if ((await page.locator(probe.selector).count()) === 0) {
      continue;
    }

    const { property, duration } = await readTransition(page, probe.selector);

    expect(property, probe.name).toContain(probe.property);

    // Every duration in the list must stay meaningful (>100ms). The global
    // override forced 0.00001s here; that is the regression this guards.
    const durations = duration.split(",").map((value) => parseFloat(value));
    expect(Math.min(...durations), probe.name).toBeGreaterThan(0.1);
  }
});

test("the reduced-motion preference leaves no global timer override", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  // Read exactly what the global reset used to clobber: the universal
  // transition duration. With the override gone, the root declares none, so
  // the computed value is the initial `0s`, not the 0.01ms it forced.
  const universal = await page.evaluate(() => {
    const computed = getComputedStyle(document.documentElement);
    return computed.transitionDuration;
  });

  expect(universal).toBe("0s");
});