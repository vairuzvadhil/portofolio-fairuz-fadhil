import { expect, test } from "@playwright/test";

test("menu opens as a dialog and closes with Escape", async ({ page }) => {
  await page.goto("/");

  const openButton = page.getByRole("button", { name: "Open menu" });
  await openButton.click();

  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();

  const closeButton = dialog.getByRole("button", { name: "Close menu" });
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Escape");

  await expect(dialog).toBeHidden();
  await expect(openButton).toBeFocused();
});

test("menu links navigate and close the overlay", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();

  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await dialog.getByRole("link", { name: "Work" }).click();

  await expect(page).toHaveURL(/\/works$/);
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
});

test("footer exposes navigation, contact, and social links", async ({
  page,
}) => {
  await page.goto("/");

  const footer = page.getByRole("contentinfo");

  await expect(footer.getByRole("link", { name: /Home/ })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(footer.getByRole("link", { name: /Work/ })).toHaveAttribute(
    "href",
    "/works",
  );
  await expect(footer.getByRole("link", { name: /About/ })).toHaveAttribute(
    "href",
    "/about",
  );
  await expect(
    footer.getByRole("link", { name: "fairuz1234fadhil@gmail.com" }),
  ).toHaveAttribute("href", "mailto:fairuz1234fadhil@gmail.com");
  await expect(
    footer.getByRole("link", { name: /Threads/ }),
  ).toHaveAttribute("href", "https://www.threads.com/");
});
