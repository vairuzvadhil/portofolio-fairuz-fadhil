import { expect, test } from "@playwright/test";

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
  await expect(next).toHaveAttribute("href", "/works");
});
