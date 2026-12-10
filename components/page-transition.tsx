"use client";

// Client because it renders motion.dev and intercepts clicks on document.
//
// A dark curtain covers the viewport while an internal route change settles:
// motion.dev fades it in, the router pushes behind it, then it lifts. The click
// is caught in the capture phase and its default prevented — next/link bails on
// `defaultPrevented`, so the router only navigates from our own push, once the
// cover is up. Without that the destination paints before the curtain arrives.
//
// `preventDefault`, not `stopPropagation`: the click still reaches Lenis's
// window handler, where a cross-route click settles its scroll inertia
// (`stopInertiaOnNavigate` in scroll-motion.tsx). We also reset Lenis just
// before pushing, so no page inherits the previous page's scroll position.
//
// The push is driven by a timer, not an animation callback: requestAnimation-
// Frame pauses in a hidden tab, and navigation must not depend on a paint.

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { resetScrollPosition } from "./scroll-motion";

/* Match the site's motion language (--motion-ease-standard:
   cubic-bezier(0.65, 0.01, 0.05, 0.99)). The cover runs shorter than the lift,
   so arriving on the new page never drags. */
const COVER_MS = 280;
const REVEAL_MS = 450;
const EASE: [number, number, number, number] = [0.65, 0.01, 0.05, 0.99];

/* If the destination never commits (a failed push), lift the curtain anyway so
   the page is never left covered. */
const SAFETY_MS = 6000;

type Phase = "idle" | "covering" | "waiting" | "revealing";

/* The destination to curtain, or null to leave the click untouched: external,
   new tab, download, modifier key, same path, or a link inside the fullscreen
   menu (that overlay owns its own close animation). */
function curtainedHref(target: EventTarget | null, event: MouseEvent) {
  const anchor = target instanceof Element ? target.closest("a") : null;

  if (!(anchor instanceof HTMLAnchorElement)) return null;
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download")) return null;
  if (anchor.closest(".menu-overlay")) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return null;
  }
  if (event.button !== 0) return null;

  const url = new URL(anchor.href, window.location.href);

  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null;

  return url.pathname + url.search + url.hash;
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const hrefRef = useRef<string | null>(null);
  const pendingRef = useRef(false);
  const pushTimer = useRef<number | undefined>(undefined);
  const safetyTimer = useRef<number | undefined>(undefined);
  const settleTimer = useRef<number | undefined>(undefined);
  /* Whether a cover was raised for the current navigation, so only a curtain
     that actually lifted announces `site:curtain-settled`. */
  const liftedRef = useRef(false);

  const goToPhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearTimers = useCallback(() => {
    window.clearTimeout(pushTimer.current);
    window.clearTimeout(safetyTimer.current);
    window.clearTimeout(settleTimer.current);
  }, []);

  useEffect(() => {
    if (reduced) {
      return;
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || phaseRef.current !== "idle") return;

      const href = curtainedHref(event.target, event);
      if (!href) return;

      // Prevent only: next/link bails on `defaultPrevented`, while Lenis still
      // receives the click and settles its inertia.
      event.preventDefault();

      hrefRef.current = href;
      pendingRef.current = true;
      liftedRef.current = true;
      goToPhase("covering");

      // Push once the cover has painted. Reset Lenis first, then jump the native
      // scroll: the screen is opaque, so the jump is unseen, and starting from
      // zero means no momentum can be written back over the new page's top.
      pushTimer.current = window.setTimeout(() => {
        // A second navigation may have moved us on already; only the cover that
        // is still up gets to push its (stale) destination.
        if (phaseRef.current !== "covering") return;

        resetScrollPosition();
        window.scrollTo(0, 0);
        const target = hrefRef.current;
        hrefRef.current = null;
        goToPhase("waiting");
        safetyTimer.current = window.setTimeout(
          () => goToPhase("revealing"),
          SAFETY_MS,
        );
        if (target) router.push(target);
      }, COVER_MS);
    }

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [reduced, router, goToPhase]);

  // The router has committed the new page: lift the curtain. Gated on a pending
  // push, so an unrelated pathname change (back/forward, hash) never reveals a
  // curtain that was never raised.
  useEffect(() => {
    if (!pendingRef.current) return;

    pendingRef.current = false;
    clearTimers();
    goToPhase("revealing");
    settleTimer.current = window.setTimeout(() => goToPhase("idle"), REVEAL_MS);
  }, [pathname, clearTimers, goToPhase]);

  // The curtain's phase is published on <html> so the destination page's
  // entrance motion knows whether it is arriving behind an opaque cover. The
  // hero rise must wait for `site:curtain-settled` instead of playing out
  // behind the cover, where it is invisible (and where the parts that stagger
  // in last never appear at all).
  useEffect(() => {
    const root = document.documentElement;

    if (phase === "idle") {
      delete root.dataset.curtain;
    } else {
      root.dataset.curtain = phase;
    }

    // The cover is fully transparent once the reveal ends; let any entrance
    // that was waiting behind it start now.
    if (phase === "idle" && liftedRef.current) {
      liftedRef.current = false;
      window.dispatchEvent(new Event("site:curtain-settled"));
    }
  }, [phase]);

  useEffect(() => clearTimers, [clearTimers]);

  const covered = phase === "covering" || phase === "waiting";

  return (
    <motion.div
      className="page-curtain"
      aria-hidden="true"
      initial={false}
      animate={{ opacity: covered ? 1 : 0 }}
      transition={{
        duration: (phase === "covering" ? COVER_MS : REVEAL_MS) / 1000,
        ease: EASE,
      }}
    />
  );
}
