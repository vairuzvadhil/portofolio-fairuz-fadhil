import { expect, test } from "@playwright/test";
import { aboutContent } from "../../components/about-content";
import { experience } from "../../components/experience-data";
import { expectNoHorizontalOverflow } from "./support/geometry";

test("about page presents the biography and experience", async ({ page }) => {
  await page.goto("/about");

  await expect(page).toHaveTitle("About — Fairuz Fadhil");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /^Curiosity has always been my starting point/,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Experience", exact: true }),
  ).toBeVisible();
});

test("biography comes from the content model", async ({ page }) => {
  await page.goto("/about");

  await expect(page.locator(".about-intro__heading")).toHaveText(
    aboutContent.heading,
  );

  const bodies = page.locator(".about-intro__body");
  await expect(bodies).toHaveCount(aboutContent.paragraphs.length);
  await expect(bodies.first()).toHaveText(
    aboutContent.paragraphs[0].map((run) => run.text).join(""),
  );
});

test("emphasised phrases render semibold", async ({ page }) => {
  await page.goto("/about");

  const strongs = page.locator(".about-intro__body strong");
  const expected = aboutContent.paragraphs.flatMap((paragraph) =>
    paragraph.filter((run) => run.strong),
  );

  await expect(strongs).toHaveCount(expected.length);

  for (const [index, run] of expected.entries()) {
    await expect(strongs.nth(index)).toHaveText(run.text);
  }
});

test("experience list matches the Figma rows", async ({ page }) => {
  await page.goto("/about");

  const list = page.locator(".exp-list");
  const items = list.locator(".exp-item");
  await expect(items).toHaveCount(experience.length);

  await expect(items.nth(0)).toContainText("Metra-Net (Telkom Group)");
  await expect(items.nth(0)).toContainText("UI/UX Designer Freelance");
  await expect(items.nth(0).locator(".exp-item__now")).toHaveText("Now");

  await expect(items.nth(1)).toContainText(
    "PT Artifisial Generatif Indonesia (AGIA)",
  );
  await expect(items.nth(1).locator(".exp-item__year")).toHaveText("2026");

  await expect(items.nth(2)).toContainText("Hukumonline.com");
  await expect(items.nth(3)).toContainText("UI/UX Designer Intern");
  await expect(items.nth(3).locator(".exp-item__year")).toHaveText("2024");
});

test("about page offers the CV request action", async ({ page }) => {
  await page.goto("/about");

  const cta = page.getByRole("link", { name: aboutContent.cvCta.label });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute("href", aboutContent.cvCta.href);
});

test("mobile portrait matches the home plate instead of stretching", async ({
  page,
  viewport,
}) => {
  test.skip(
    (viewport?.width ?? 0) > 767,
    "desktop keeps the 285 plate; only the mobile column stretched",
  );

  const plate = (selector: string) =>
    page.evaluate((target) => {
      const node = document.querySelector(target)!;
      const box = node.getBoundingClientRect();
      return { width: Math.round(box.width), height: Math.round(box.height) };
    }, selector);

  await page.goto("/");
  const home = await plate(".about-portrait");

  await page.goto("/about");
  const about = await plate(".about-intro__portrait");

  // Same plate as home, not the full single column (~342 on a 390 phone).
  expect(about).toEqual(home);
  expect(about.width).toBeLessThanOrEqual(203);
});

test("about page does not overflow horizontally", async ({ page }) => {
  await page.goto("/about");

  await expectNoHorizontalOverflow(page);
});
