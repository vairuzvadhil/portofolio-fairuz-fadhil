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

test("the menu top bar keeps its logo and close button on every open", async ({
  page,
}) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Site menu" });
  const logo = dialog.locator(".menu-overlay__top .logo-badge");
  const closeButton = dialog.getByRole("button", { name: "Close menu" });

  // Open, close, then open again. The close timeline used to leave an inline
  // `visibility: hidden` on the top bar that the open timeline — which only
  // animates opacity — never cleared, so the second open showed an empty header.
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(logo).toBeVisible();
  await expect(closeButton).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(logo).toBeVisible();
  await expect(closeButton).toBeVisible();
});

test("the navbar surface follows the route chosen from the menu", async ({
  page,
}) => {
  await page.goto("/");
  const surface = page.locator(".site-header");

  const openAndChoose = async (name: string) => {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("dialog", { name: "Site menu" })
      .getByRole("link", { name, exact: true })
      .click();
  };

  // The dark homepage hero.
  await expect(surface).toHaveAttribute("data-surface", "dark");

  // Both /works and /about are light pages with no hero, so the navbar must
  // repaint itself as soon as the route changes — not only after a scroll.
  await openAndChoose("Work");
  await expect(page).toHaveURL(/\/works$/);
  await expect(surface).toHaveAttribute("data-surface", "light");

  await openAndChoose("About");
  await expect(page).toHaveURL(/\/about$/);
  await expect(surface).toHaveAttribute("data-surface", "light");

  await openAndChoose("Home");
  await expect(page).toHaveURL(/\/$/);
  await expect(surface).toHaveAttribute("data-surface", "dark");
});

test("the navbar surface survives opening and closing the menu", async ({
  page,
}) => {
  await page.goto("/");
  const surface = page.locator(".site-header");
  await expect(surface).toHaveAttribute("data-surface", "dark");

  // The menu marks the page `inert` while it is open, hiding the real backdrop
  // from the surface probe. A scroll or resize arriving while the menu is open
  // (a phone fires resize as the URL bar moves) used to re-read the backdrop,
  // fall through to the white body, and leave the button miscoloured. The probe
  // now holds its reading until the menu closes.
  const openButton = page.getByRole("button", { name: "Open menu" });
  const closeButton = page.getByRole("button", { name: "Close menu" });

  await openButton.click();
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await expect(surface).toHaveAttribute("data-surface", "dark");

  await closeButton.click();
  await expect(surface).toHaveAttribute("data-surface", "dark");

  await openButton.click();
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await page.keyboard.press("Escape");
  await expect(surface).toHaveAttribute("data-surface", "dark");
});

test("an internal route change starts at the top of the new page", async ({
  page,
}) => {
  await page.goto("/works/cazbox-supply-management");

  // Lenis attaches after hydration; scrolling before it exists means the flick
  // is never picked up and there is no inertia to test against.
  await expect
    .poll(() =>
      page.evaluate(() =>
        document.documentElement.classList.contains("lenis"),
      ),
    )
    .toBe(true);

  // Park a little above the next-work link, then flick so Lenis is mid-glide
  // (it marks itself with `.lenis-scrolling`) when the link enters view.
  // Clicking now is the reported case: a native scroll reset is written back by
  // Lenis's still running animation, and the new page opens at the previous
  // page's foot.
  //
  // Park from the link's own position rather than a fixed offset from the
  // document foot: the footer sits far enough above the end of this page that a
  // foot-relative park plus two full flicks clamps at max scroll with the link
  // already above the viewport.
  const parkAboveNextWork = await page.evaluate(() => {
    const link = document.querySelector(".cs-next__link");
    if (!link) {
      throw new Error("Case study has no next-work link");
    }
    return Math.round(
      link.getBoundingClientRect().top + window.scrollY - window.innerHeight * 1.05,
    );
  });
  await page.evaluate((target) => window.scrollTo(0, target), parkAboveNextWork);
  await page.waitForTimeout(400);

  // One flick brings the link into view while Lenis is still gliding.
  await page.mouse.wheel(0, 300);

  await expect
    .poll(() =>
      page.evaluate(() => {
        const link = document.querySelector(".cs-next__link");
        if (!link) {
          return false;
        }
        const rect = link.getBoundingClientRect();
        return (
          rect.top < window.innerHeight - 40 &&
          rect.bottom > 40 &&
          document.documentElement.classList.contains("lenis-scrolling")
        );
      }),
    )
    .toBe(true);

  await page.locator(".cs-next__link").click();

  await expect(page).toHaveURL(/\/works\/hukomonline-dsai$/);
  await expect
    .poll(() => page.evaluate(() => Math.round(window.scrollY)))
    .toBe(0);
});

test("a route change is covered, and the curtain never takes a click", async ({
  page,
}) => {
  await page.goto("/");

  const curtain = page.locator(".page-curtain");
  await expect(curtain).toHaveCount(1);

  // It is a painted layer only: never a hit target, never announced. An open
  // state on load would hide the first paint behind it.
  await expect(curtain).toHaveCSS("pointer-events", "none");
  await expect(curtain).toHaveAttribute("aria-hidden", "true");
  await expect(curtain).toHaveCSS("opacity", "0");

  await page.getByRole("link", { name: /View selected works/ }).click();

  // The click is intercepted until the cover is up, so the new route is reached
  // with the curtain at full opacity.
  await expect(page).toHaveURL(/\/works$/);
});

test("the curtain waits for the cover under reduced motion too, without moving", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  // Under the preference there is no cover at all: navigation goes straight
  // through, and the destination still opens at the top. The footer link is the
  // one that is genuinely reachable from the bottom of the page.
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: /Work/ })
    .click();

  await expect(page).toHaveURL(/\/works$/);
  await expect
    .poll(() => page.evaluate(() => Math.round(window.scrollY)))
    .toBe(0);
  await expect(page.locator(".page-curtain")).toHaveCSS("opacity", "0");
});

test("the menu portrait uses the same asset as the home plate", async ({
  page,
}) => {
  const portraitSrc = (selector: string) =>
    page.locator(selector).evaluate((node) => {
      const img = node.querySelector("img");
      return new URL(img!.getAttribute("src")!, window.location.href).pathname;
    });

  await page.goto("/");
  const home = await portraitSrc(".about-portrait");

  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = await portraitSrc(".menu-overlay__portrait-media");

  expect(menu).toBe(home);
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
  ).toHaveAttribute("href", "https://www.threads.com/@frzfdhl");
  await expect(
    footer.getByRole("link", { name: /LinkedIn/ }),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/fairuzfadhil");
});

test("the navbar returns when arriving from a scrolled page", async ({
  page,
}) => {
  /* Leaving a page while the navbar is sliding away used to carry the hidden
     state into the next route. The destination starts at the top, so no scroll
     event fires and the navbar stays invisible — reported on /about after
     clicking "More About Me" in the home page's about section. */
  await page.goto("/");
  await page.locator(".about-cta").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);

  await page.locator(".about-cta").click();
  await expect(page).toHaveURL(/\/about$/);

  const header = page.locator(".site-header");
  await expect(header).not.toHaveAttribute("data-scrolling", "true");
  await expect(header).toHaveCSS("opacity", "1");
});
