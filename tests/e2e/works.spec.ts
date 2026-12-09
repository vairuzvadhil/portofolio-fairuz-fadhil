import { expect, test } from "@playwright/test";
import { projects } from "../../components/works-data";
import { expectNoHorizontalOverflow } from "./support/geometry";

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

test("work index exposes a unique description", async ({ page }) => {
  await page.goto("/works");

  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");

  expect(description).toBe(
    "Selected product design work by Fairuz Fadhil — Product Designer.",
  );
});

test("each published row has one link and the rest are not focusable", async ({
  page,
}) => {
  await page.goto("/works");

  const rows = page.locator(".work-row");
  const published = projects.filter((project) => project.hasCaseStudy);

  await expect(rows.locator("a")).toHaveCount(published.length);

  for (const project of published) {
    const link = page.getByRole("link", { name: project.cardTitle });
    await expect(link).toHaveAttribute("href", `/works/${project.slug}`);
  }
});

test("locked projects stay unlinked and announce why", async ({ page }) => {
  await page.goto("/works");

  const locked = projects.filter((project) => project.locked);
  const lockIcons = page.locator(".work-lock");

  await expect(lockIcons).toHaveCount(locked.length);
  await expect(lockIcons.first()).toHaveAttribute(
    "aria-label",
    "Case study not published yet",
  );

  for (const project of locked) {
    await expect(
      page.getByRole("link", { name: project.cardTitle }),
    ).toHaveCount(0);
  }
});

test("a locked row shows a Coming soon hint on hover and focus", async ({
  page,
}) => {
  await page.goto("/works");

  const row = page.locator(".work-row--locked");
  await expect(row).toHaveCount(1);
  const hint = page.locator("#work-hint-tooltip");

  // Nothing shows until the row is engaged.
  await expect(hint).toHaveCount(0);

  await row.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  if (!box) {
    throw new Error("Locked work row has no layout box");
  }

  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 3);
  await expect(hint).toBeVisible();
  await expect(hint).toHaveText("Coming soon");

  // The hint is the row's description, so it is announced to screen readers.
  await expect(row).toHaveAttribute("aria-describedby", "work-hint-tooltip");

  // It tracks the cursor, offset clear of the pointer like the role tooltip.
  const before = (await hint.boundingBox())!;
  await page.mouse.move(
    box.x + box.width / 2 + 40,
    box.y + box.height / 3 + 20,
  );
  await expect
    .poll(async () => (await hint.boundingBox())?.x)
    .toBeGreaterThan(before.x);

  // Leaving hides it; focusing the row (no pointer) brings it back.
  await page.mouse.move(1, 1);
  await expect(hint).toHaveCount(0);

  await row.focus();
  await expect(hint).toBeVisible();
});

test("the Coming soon hint matches the role tooltip surface", async ({
  page,
}) => {
  await page.goto("/works");

  const row = page.locator(".work-row--locked");
  await row.scrollIntoViewIfNeeded();
  await row.focus();

  const style = await page.locator("#work-hint-tooltip").evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      background: s.backgroundColor,
      color: s.color,
      radius: s.borderRadius,
      fontSize: s.fontSize,
      fontWeight: s.fontWeight,
      padding: s.padding,
    };
  });

  // Figma `tooltip-bkkbn`: neutral-02 pill, neutral-10 label, radius 14,
  // 12/18 SemiBold, 12/16 padding — the same surface as `tooltip-role`.
  expect(style).toEqual({
    background: "rgb(238, 238, 238)",
    color: "rgb(79, 79, 79)",
    radius: "14px",
    fontSize: "12px",
    fontWeight: "600",
    padding: "12px 16px",
  });
});

test("work index does not overflow horizontally", async ({ page }) => {
  await page.goto("/works");

  await expectNoHorizontalOverflow(page);
});
