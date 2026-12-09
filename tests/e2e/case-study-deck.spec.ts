import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./support/geometry";

const CAZBOX = "/works/cazbox-supply-management";

/**
 * Item 6: the "Understanding the Users" deck is a motion.dev card stack with
 * two ways to change the card (caret buttons and swipe), plus a 15s autoplay
 * that runs only while the deck is in view and pauses on the pause button.
 */
test("deck carets and keyboard cycle the active card", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();

  const activeRole = () =>
    page.locator('.cs-testimonial[data-active] .cs-testimonial__role').innerText();

  await expect(page.locator('.cs-testimonial[data-active]')).toHaveCount(1);
  const first = await activeRole();

  await page.getByRole("button", { name: "Testimoni berikutnya" }).click();
  await expect.poll(activeRole).not.toBe(first);

  await page.getByRole("button", { name: "Testimoni sebelumnya" }).click();
  await expect.poll(activeRole).toBe(first);

  // Arrow keys move the stack too (the stage is focusable via its controls).
  await page.locator(".cs-deck__stage").focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(activeRole).not.toBe(first);
});

test("swiping the front card changes it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);

  const stage = page.locator(".cs-deck");
  await stage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll('.cs-testimonial[data-depth="1"]')].every(
          (node) => getComputedStyle(node).transform !== "none",
        ),
      ),
    )
    .toBe(true);

  const activeRole = () =>
    page.locator('.cs-testimonial[data-active] .cs-testimonial__role').innerText();
  const first = await activeRole();

  const card = page.locator(".cs-testimonial[data-active]");
  const box = (await card.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 200, box.y + box.height / 2, {
    steps: 12,
  });
  await page.mouse.up();

  await expect.poll(activeRole).not.toBe(first);
});

test("deck autoplays while in view and pauses on demand", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);

  // Autoplay is gated on the section being in view; the progress pill flips to
  // `data-running` only then.
  const progress = page.locator(".cs-deck__progress");
  await expect(progress).not.toHaveAttribute("data-running", "true");

  await page.locator(".cs-deck").scrollIntoViewIfNeeded();
  await expect(progress).toHaveAttribute("data-running", "true");

  await page.getByRole("button", { name: "Jeda testimoni" }).click();
  await expect(progress).not.toHaveAttribute("data-running", "true");
  const paused = page.getByRole("button", { name: "Putar testimoni" });
  await expect(paused).toBeVisible();

  await paused.click();
  await expect(progress).toHaveAttribute("data-running", "true");
});

test("deck cards follow the role colour tokens", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();

  const tones = await page.evaluate(() =>
    [...document.querySelectorAll(".cs-testimonial")].map((node) => {
      const style = getComputedStyle(node);
      return {
        tone: node.getAttribute("data-tone"),
        background: style.backgroundColor,
        font: style.fontFamily,
      };
    }),
  );

  const byTone = Object.fromEntries(tones.map((entry) => [entry.tone, entry]));
  expect(byTone.merchant.background).toBe("rgb(255, 252, 221)");
  expect(byTone.operations.background).toBe("rgb(234, 248, 245)");
  expect(byTone.reviewer.background).toBe("rgb(249, 236, 247)");

  // Figma sets every quote in Averia Serif Libre.
  for (const entry of tones) {
    expect(entry.font).toContain("Averia Serif Libre");
  }
});

test("deck fans the cards sideways and keeps them fully opaque", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "the fan is a desktop layout; phones stack full-width");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();

  // The cards mount in their mobile shape (x:0) and spring to the desktop fan
  // once the desktop breakpoint resolves, so wait for the fan to settle — a
  // `transform !== none` check passes mid-flight and reads x back near zero.
  await expect
    .poll(() =>
      page.evaluate(() => {
        const deck = document.querySelector(".cs-deck")!.getBoundingClientRect();
        return [...document.querySelectorAll(".cs-testimonial")].some((node) => {
          const box = node.getBoundingClientRect();
          return box.x + box.width / 2 - (deck.x + deck.width / 2) < -20;
        });
      }),
    )
    .toBe(true);

  const cards = await page.evaluate(() => {
    const deck = document.querySelector(".cs-deck")!.getBoundingClientRect();
    return [...document.querySelectorAll(".cs-testimonial")].map((node) => {
      const box = node.getBoundingClientRect();
      const style = getComputedStyle(node);
      return {
        depth: Number(node.getAttribute("data-depth")),
        opacity: Number(style.opacity),
        centerX: box.x + box.width / 2 - (deck.x + deck.width / 2),
        transform: style.transform,
      };
    });
  });

  // Figma Group 146: the front card is centred, the two behind it fan left and
  // right rather than stacking straight up.
  const front = cards.find((c) => c.depth === 0)!;
  const fan = cards.filter((c) => c.depth > 0);
  expect(Math.abs(front.centerX)).toBeLessThanOrEqual(2);
  expect(fan.some((c) => c.centerX < -20), "one card fans left").toBe(true);
  expect(fan.some((c) => c.centerX > 20), "one card fans right").toBe(true);

  // The back cards tilt in opposite directions.
  const tilts = fans(cards);
  expect(tilts.some((t) => t > 1.5)).toBe(true);
  expect(tilts.some((t) => t < -1.5)).toBe(true);

  // Figma draws all three cards fully opaque; the old build dimmed the back
  // two to 0.55 and read as washed out.
  for (const card of cards) {
    expect(card.opacity).toBe(1);
  }
});

function fans(cards: { transform: string }[]): number[] {
  return cards
    .filter((c) => c.transform && c.transform !== "none")
    .map((c) => {
      const m = c.transform.match(/matrix\(([^)]+)\)/);
      if (!m) return 0;
      const [a, b] = m[1].split(",").map(Number);
      return (Math.atan2(b, a) * 180) / Math.PI;
    });
}

test("the active slide is a 25s progress bar with a Phosphor pause icon", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();

  // The bar only fills once the IntersectionObserver reports the deck in view.
  await expect(page.locator(".cs-deck__progress")).toHaveAttribute(
    "data-running",
    "true",
  );

  // One long track (98px) with two dots (8px) — a bar, not three equal pills.
  const segments = await page.evaluate(() =>
    [...document.querySelectorAll(".cs-deck__segment")].map((node) => ({
      width: Math.round(node.getBoundingClientRect().width),
      active: node.classList.contains("is-active"),
    })),
  );
  expect(segments.filter((s) => s.active)).toHaveLength(1);
  expect(segments.find((s) => s.active)!.width).toBeGreaterThanOrEqual(90);
  expect(segments.filter((s) => !s.active).every((s) => s.width <= 12)).toBe(true);

  // The fill is driven by a JS-timed animation equal to the 25s autoplay, so
  // the bar and the card can never drift apart.
  const duration = await page.evaluate(() => {
    const fill = document.querySelector<HTMLElement>(".cs-deck__fill")!;
    const style = getComputedStyle(fill);
    return {
      name: style.animationName,
      duration: style.animationDuration,
      state: style.animationPlayState,
    };
  });
  expect(duration.name).toBe("cs-deck-fill");
  expect(duration.duration).toBe("25s");
  expect(duration.state).toBe("running");

  // Pausing flips the bar to a held state rather than resetting it.
  await page.getByRole("button", { name: "Jeda testimoni" }).click();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          getComputedStyle(
            document.querySelector<HTMLElement>(".cs-deck__fill")!,
          ).animationPlayState,
      ),
    )
    .toBe("paused");
});

test("phone cards keep breathing room and fan by width instead of edge-to-edge", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "the width fan is a phone layout");
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();

  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.querySelectorAll('.cs-testimonial[data-depth="1"]')].every(
          (node) => getComputedStyle(node).transform !== "none",
        ),
      ),
    )
    .toBe(true);

  const measured = await page.evaluate(() => {
    const vw = window.innerWidth;
    const cards = [...document.querySelectorAll(".cs-testimonial")].map(
      (node) => {
        const box = node.getBoundingClientRect();
        return {
          depth: Number(node.getAttribute("data-depth")),
          width: box.width,
          left: box.left,
          right: box.right,
        };
      },
    );
    return { vw, cards };
  });

  const front = measured.cards.find((c) => c.depth === 0)!;
  const back = measured.cards.filter((c) => c.depth > 0);

  // The front card is the narrowest; the two behind it are wider, which is
  // what reads as a fan without an x offset that would clip a corner.
  expect(back.every((c) => c.width > front.width)).toBe(true);

  // No card runs to the screen edge, and nothing overflows horizontally.
  const minMargin = Math.min(
    ...measured.cards.map((c) =>
      Math.min(c.left, measured.vw - c.right),
    ),
  );
  expect(minMargin).toBeGreaterThanOrEqual(12);
  await expectNoHorizontalOverflow(page);
});

test("the deck and its controls stay within one laptop viewport", async ({
  page,
}) => {
  // 1366x768 is the tightest common laptop: the whole carousel — the tallest
  // card and the progress bar under it — must fit without the reader having to
  // scroll to reach the controls.
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(CAZBOX);
  await page.locator(".cs-deck").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  const measured = await page.evaluate(() => {
    const stack = document.querySelector(".cs-deck__stack")!.getBoundingClientRect();
    const boxes = [...document.querySelectorAll(".cs-testimonial")].map((n) =>
      n.getBoundingClientRect(),
    );
    const deck = document.querySelector(".cs-deck")!;
    const controls = document.querySelector(".cs-deck__controls")!;
    return {
      // How far the fanned cards reach past the stage box (negative = inside).
      overflowTop: Math.round(Math.min(...boxes.map((b) => b.top)) - stack.top),
      overflowBottom: Math.round(
        Math.max(...boxes.map((b) => b.bottom)) - stack.bottom,
      ),
      deckHeight: Math.round(deck.getBoundingClientRect().height),
      controlsBottom: Math.round(controls.getBoundingClientRect().bottom),
      vh: window.innerHeight,
    };
  });

  // The stage hugs the fanned cards instead of the fixed 814px Figma canvas,
  // and no rotated corner is clipped by it.
  expect(measured.overflowTop).toBeGreaterThanOrEqual(-4);
  expect(measured.overflowBottom).toBeLessThanOrEqual(4);
  // Card + gap + control bar all fit above the fold.
  expect(measured.controlsBottom).toBeLessThanOrEqual(measured.vh);
  expect(measured.deckHeight).toBeLessThanOrEqual(measured.vh);
});
