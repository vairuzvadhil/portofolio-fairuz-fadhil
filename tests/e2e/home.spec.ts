import { expect, test } from "@playwright/test";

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
