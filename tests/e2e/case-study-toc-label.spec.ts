import { expect, test } from "@playwright/test";

/* The case-study TOC matches Figma frame-by-frame, at the owner's request:
   the caption is 12/18 Medium in Neutral06 (Cazbox) or Neutral07 (DSAI), and
   every row is 12/18 SemiBold — Neutral08 for the rows still ahead, Neutral11
   for the one the reader is on. These colours sit below AA, which is why
   `a11y.spec.ts` exempts this column alone; see `support/contrast-exemption.ts`.
   The eyebrow and the meta labels stay on `--color-text-secondary` (#6d6d6d). */
test("toc caption and links follow Figma's colours", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.includes("mobile"), "the TOC is desktop only");

  await page.goto("/works/cazbox-supply-management");

  await expect(page.locator(".cs-toc__label")).toHaveCSS(
    "color",
    "rgb(185, 185, 185)",
  );

  /* At the top of the page no section has crossed the reading line yet, so
     every row is still Figma's resting Neutral08. */
  const rows = page.locator(".cs-toc__list a");
  await expect(rows.first()).toHaveCSS("color", "rgb(138, 138, 138)");

  /* Once a section is reached, its row turns Figma's Neutral11. */
  const current = page.getByRole("link", { name: "The Problem" });
  await current.click();
  await expect(current).toHaveAttribute("aria-current", "location");
  await expect(current).toHaveCSS("color", "rgb(50, 50, 50)");

  await expect(page.locator(".cs-eyebrow")).toHaveCSS(
    "color",
    "rgb(109, 109, 109)",
  );
  await expect(page.locator(".cs-meta__label").first()).toHaveCSS(
    "color",
    "rgb(109, 109, 109)",
  );
});

test("the DSAI toc caption uses neutral-07", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes("mobile"), "the TOC is desktop only");

  await page.goto("/works/hukomonline-dsai");

  await expect(page.locator(".cs-toc__label")).toHaveCSS(
    "color",
    "rgb(168, 168, 168)",
  );
});
