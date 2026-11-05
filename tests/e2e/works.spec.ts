import { expect, test } from "@playwright/test";
import { projects } from "../../components/works-data";

test("work index lists every project in catalog order", async ({ page }) => {
  await page.goto("/works");

  await expect(page).toHaveTitle("Work — Fairuz Fadhil");
  await expect(
    page.getByRole("heading", { level: 1, name: "All Wooorks" }),
  ).toBeVisible();
  const titles = page.locator("h2.work-title");
  await expect(titles).toHaveCount(projects.length);
  await expect(titles).toHaveText(
    projects.map((project) => project.cardTitle),
  );
});
