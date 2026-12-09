import { expect, test } from "@playwright/test";

test("an unknown route offers a way back home", async ({ page }) => {
  await page.goto("/works/tidak-ada-slug-ini");

  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", {
      name: "Looks like curiosity took us somewhere else.",
    }),
  ).toBeVisible();

  const home = main.getByRole("link", { name: "Go back home" });
  await expect(home).toHaveAttribute("href", "/");

  await expect(
    main.getByRole("link", { name: "Let's talk via email" }),
  ).toHaveAttribute("href", "mailto:fairuz1234fadhil@gmail.com");

  await home.click();
  await expect(page).toHaveURL("/");
});
