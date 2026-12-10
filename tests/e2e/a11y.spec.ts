import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { filterExemptedViolations } from "./support/contrast-exemption";

const routes = [
  "/",
  "/works",
  "/works/cazbox-supply-management",
  "/works/hukomonline-dsai",
  "/about",
];

for (const route of routes) {
  test(`accessibility scan passes on ${route}`, async ({ page }) => {
    /* Scan the settled state. The scroll reveals animate `opacity` from 0, so a
       scan taken mid-fade reads each colour blended with the background —
       `neutral-09` at ~0.88 lands at 4.23:1 and fails even though the finished
       state passes — and axe walks the page as it checks, which restarts the
       fades. Under `prefers-reduced-motion: reduce` the whole timeline is
       skipped (see `scroll-motion.tsx`) and every element sits at its final
       opacity, so the scan is both correct and deterministic. */
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);

    const results = await new AxeBuilder({ page }).analyze();

    /* `color-contrast` stays enabled everywhere. The only node allowed to sit
       below 4.5:1 is the case-study TOC caption, which keeps Figma's Neutral08
       verbatim at the owner's request; see `support/contrast-exemption.ts`. */
    expect(await filterExemptedViolations(page, results)).toEqual([]);
  });
}
