import { expect, type Page } from "@playwright/test";

/**
 * Shared geometry assertions for the e2e suite.
 *
 * The horizontal-overflow check appeared verbatim in six specs. It lives here
 * so a change to the tolerance is made once, and so a new route gets the same
 * assertion by importing it rather than copy-pasting a block.
 *
 * Tolerance: one pixel. Sub-pixel rounding in layout and zoom means
 * `scrollWidth` and `clientWidth` can differ by 1 without anything being
 * actually off-screen; the measurement is `document.documentElement`, the
 * element that owns the page scroll box.
 */
export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth };
  });

  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
}

/** The measured widths behind `expectNoHorizontalOverflow`, for tests that also
 *  need the numbers (e.g. to compare a viewport against the scroll box). */
export async function measureHorizontalOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth };
  });
}