import { expect, test } from "@playwright/test";

test("about page presents the biography and experience", async ({ page }) => {
  await page.goto("/about");

  await expect(page).toHaveTitle("About — Fairuz Fadhil");
  await expect(
    page.getByRole("heading", { level: 1, name: "About Me" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Experience" }),
  ).toBeVisible();

  const trigger = page.getByRole("button", {
    name: /PT Justika Siar Publika/,
  });
  const panelId = await trigger.getAttribute("aria-controls");
  expect(panelId).not.toBeNull();
  const panel = page.locator(`[id="${panelId}"]`);

  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(panel).toHaveAttribute("aria-hidden", "true");

  await trigger.click();

  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toHaveAttribute("aria-hidden", "false");
  await expect(
    page.getByText("Documented 5+ design system components"),
  ).toBeVisible();
});

test("experience accordion responds to keyboard", async ({ page }) => {
  await page.goto("/about");

  const trigger = page.getByRole("button", {
    name: /PT Justika Siar Publika/,
  });

  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});
