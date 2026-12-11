"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "./site-config";
import { SiteMenu } from "./site-menu";

type Surface = "dark" | "dark-soft" | "light";

/* Mid-grey crossover: below it white text reads, above it dark text does. */
const LUMINANCE_THRESHOLD = 0.2;

function relativeLuminance(red: number, green: number, blue: number) {
  const [r, g, b] = [red, green, blue].map((channel) => {
    const value = channel / 255;
    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* Returns null for a colour that paints nothing (transparent) or cannot be
   parsed, so the caller can keep walking up the tree. */
function luminanceOf(color: string) {
  const channels = color.match(/[\d.]+/g);

  if (!channels || channels.length < 3 || Number(channels[3] ?? 1) < 0.5) {
    return null;
  }

  const [red, green, blue] = channels.map(Number);

  return relativeLuminance(red, green, blue);
}

/* The topmost element painted under the header band, used to read the surface
   when a section scrolls up behind the navbar. */
function backdropBehindHeader(header: HTMLElement) {
  const x = Math.round(window.innerWidth / 2);
  const y = Math.round(header.offsetHeight / 2);

  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element) || element.closest(".menu-overlay")) {
      continue;
    }

    return element as HTMLElement;
  }

  return null;
}

/* Walks up until something actually paints a colour. Gradients are skipped —
   the hero ones are handled before this runs. */
function paintedSurface(element: HTMLElement | null): Surface {
  let node: HTMLElement | null = element;

  while (node) {
    const style = getComputedStyle(node);

    if (style.backgroundImage === "none") {
      const luminance = luminanceOf(style.backgroundColor);

      if (luminance !== null) {
        return luminance > LUMINANCE_THRESHOLD ? "light" : "dark";
      }
    }

    node = node.parentElement;
  }

  return "light";
}

/**
 * Figma navbar variants, measured per frame:
 *   Beranda hero      neutral-10 outline, neutral-00 label  → "dark"
 *   case-study hero   neutral-04 outline, neutral-04 label  → "dark-soft"
 *   white surface     neutral-04 outline, neutral-11 label  → "light"
 *
 * Every homepage section is in normal flow (the hero is no longer pinned), so
 * whatever is actually painted under the header band is also what the button
 * sits on. Probing that element is therefore correct for the hero, the white
 * About panel and the dark Works band alike.
 *
 * Case studies do not come through here — see `caseStudyFilled`.
 */
function readSurface(header: HTMLElement): Surface {
  const hero = document.querySelector<HTMLElement>(".hero");

  if (!hero) {
    return "light";
  }

  const backdrop = backdropBehindHeader(header);

  if (backdrop && !header.contains(backdrop)) {
    return paintedSurface(backdrop);
  }

  // The header has scrolled past the dark region.
  if (hero.getBoundingClientRect().bottom < header.offsetHeight / 2) {
    return "light";
  }

  // The homepage hero animates from neutral-12 to white as it scrolls.
  const luminance = luminanceOf(getComputedStyle(hero).backgroundColor);

  return luminance !== null && luminance > LUMINANCE_THRESHOLD
    ? "light"
    : "dark";
}

/**
 * True once the table of contents has reached the navbar. Both variants are
 * sticky at a known offset, so a rect that has arrived at its own computed
 * `top` is a pinned one. Only one of the two renders at a given width; the
 * other reports no client rects and is skipped.
 */
function tocReachedHeader(): boolean {
  const tocs = document.querySelectorAll<HTMLElement>(".cs-toc, .cs-mobile-toc");

  for (const toc of tocs) {
    if (toc.getClientRects().length === 0) {
      continue;
    }

    const offset = Number.parseFloat(getComputedStyle(toc).top);

    if (
      Number.isFinite(offset) &&
      toc.getBoundingClientRect().top <= offset + 1
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Case studies keep the navbar on screen and fill it with white once the hero
 * has passed behind it — the turn happens when the table of contents arrives
 * at the header.
 *
 * Both triggers are checked because they are not the same instant: the hero
 * ends a little before the TOC reaches its sticky offset, and a transparent
 * band in that gap would put the white label on the white article. Either one
 * fills, so the gap cannot open.
 */
function caseStudyFilled(header: HTMLElement): boolean {
  const hero = document.querySelector<HTMLElement>(".cs-hero");

  if (hero && hero.getBoundingClientRect().bottom < header.offsetHeight) {
    return true;
  }

  return tocReachedHeader();
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // `scheduleSync` from the active effect, so the mount-lifetime DOM observer
  // below always calls the current one.
  const scheduleSyncRef = useRef<() => void>(() => {});
  // Whether the fullscreen menu currently owns the page (it marks the page
  // `inert`), so the surface probe knows to hold its reading.
  const menuOpenRef = useRef(false);
  // The first paint follows the route so hydration matches the server HTML;
  // the probe below corrects it once the page settles or scrolls.
  const [surface, setSurface] = useState<Surface>(() =>
    pathname === "/"
      ? "dark"
      : pathname.startsWith("/works/")
        ? "dark-soft"
        : "light",
  );

  // Case studies keep the navbar in place and turn it white over the TOC;
  // every other route still slides it away while the page scrolls.
  const isCaseStudy = pathname.startsWith("/works/");

  useEffect(() => {
    const header = headerRef.current;
    if (!header) {
      return;
    }

    /* A route change starts at the top of the next page, so a hidden state
       inherited from the route we came from has to be dropped on arrival —
       otherwise arriving on a page from a scrolled one leaves the navbar
       invisible, with no scroll event to restore it. */
    header.removeAttribute("data-scrolling");

    let timer: number | undefined;
    let frame = 0;

    function syncSurface() {
      // While the fullscreen menu is open the header sits behind it and the
      // page is `inert`, so the backdrop probe cannot see past the overlay and
      // would fall through to <body> — reading the wrong surface and leaving
      // the button miscoloured once the menu closes. Freeze it, then re-read on
      // `site:menu-close` (dispatched once the overlay has released the page).
      if (menuOpenRef.current) {
        return;
      }

      if (isCaseStudy) {
        // One condition drives the fill and the label together, so the navbar
        // never shows white text over a still-transparent band.
        const filled = caseStudyFilled(header!);

        setSurface((current) => {
          const next: Surface = filled ? "light" : "dark-soft";
          return current === next ? current : next;
        });

        if (filled) {
          header!.setAttribute("data-pinned", "true");
        } else {
          header!.removeAttribute("data-pinned");
        }

        return;
      }

      header!.removeAttribute("data-pinned");

      const next = readSurface(header!);
      setSurface((current) => (current === next ? current : next));
    }

    function scheduleSync() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        syncSurface();
      });
    }

    scheduleSyncRef.current = scheduleSync;

    function onScroll() {
      if (!isCaseStudy) {
        header!.setAttribute("data-scrolling", "true");
        if (timer) {
          window.clearTimeout(timer);
        }
        timer = window.setTimeout(() => {
          headerRef.current?.removeAttribute("data-scrolling");
        }, 260);
      }

      scheduleSync();
    }

    syncSurface();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncSurface);

    // The menu marks the page `inert` while it is open, which hides the real
    // backdrop from the probe. Hold the reading while it is open and recompute
    // once it closes — `site:menu-close` is dispatched after the lock is
    // released, so the page is visible again by the time we re-read it.
    function onMenuOpen() {
      menuOpenRef.current = true;
    }

    function onMenuClose() {
      menuOpenRef.current = false;
      scheduleSync();
    }

    window.addEventListener("site:menu-open", onMenuOpen);
    window.addEventListener("site:menu-close", onMenuClose);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncSurface);
      window.removeEventListener("site:menu-open", onMenuOpen);
      window.removeEventListener("site:menu-close", onMenuClose);
      if (timer) {
        window.clearTimeout(timer);
      }
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
    // `pathname` is a dependency, not just `isCaseStudy`: navigating between two
    // routes of the same kind (for example Home → Works, both non-case-study)
    // leaves `isCaseStudy` unchanged, so without it the surface keeps the
    // previous page's value — white text on the new page's light background —
    // until a scroll happens to fire.
  }, [isCaseStudy, pathname]);

  // A client-side route change updates `pathname` before the new page's DOM
  // streams in, so the effect above can read the *previous* page's tree and pick
  // the wrong surface (e.g. white text left on the new light page). One observer
  // for the component's whole life — not rebuilt per route — re-reads on every
  // DOM change, so the surface follows the swap instead of waiting for a scroll.
  // `subtree` matters: Next swaps the page inside `.page-stack`, a child of body,
  // so watching body's direct children alone would miss it.
  useEffect(() => {
    const observer = new MutationObserver(() => scheduleSyncRef.current());
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  function openMenu() {
    headerRef.current?.removeAttribute("data-scrolling");
    setOpen(true);
  }

  return (
    <>
      <header ref={headerRef} className="site-header" data-surface={surface}>
        <Link
          className="logo-badge"
          href="/"
          aria-label={`${site.name} — home`}
        >
          <Image
            src="/asset/logo.png"
            alt={site.name}
            width={285}
            height={120}
            priority
          />
        </Link>
        <button
          ref={triggerRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Open menu"
          onClick={openMenu}
        >
          Menu
        </button>
      </header>
      <SiteMenu
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}