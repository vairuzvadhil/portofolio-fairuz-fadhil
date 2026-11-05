import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/works", "/works/cazbox-supply-management", "/about"];
const ignoredRules = ["color-contrast"];

for (const route of routes) {
  test(`accessibility scan passes on ${route}`, async ({ page }) => {
    await page.goto(route);

    const results = await new AxeBuilder({ page })
      .disableRules(ignoredRules)
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
