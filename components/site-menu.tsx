"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { site } from "./site-config";

const emptySubscribe = () => () => {};

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function SiteMenu({ open, onClose, triggerRef }: SiteMenuProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasOpenedRef = useRef(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const scrollLockRef = useRef<{ html: string; body: string } | null>(null);
  const backgroundRef = useRef<{ element: HTMLElement; inert: boolean }[]>([]);

  const lockScroll = useCallback(() => {
    if (scrollLockRef.current) {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    scrollLockRef.current = {
      html: html.style.overflow,
      body: body.style.overflow,
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    window.dispatchEvent(new Event("site:menu-open"));
  }, []);

  const unlockScroll = useCallback(() => {
    if (!scrollLockRef.current) {
      return;
    }

    document.documentElement.style.overflow = scrollLockRef.current.html;
    document.body.style.overflow = scrollLockRef.current.body;
    scrollLockRef.current = null;
    window.dispatchEvent(new Event("site:menu-close"));
  }, []);

  const lockBackground = useCallback((overlay: HTMLElement) => {
    if (backgroundRef.current.length > 0) {
      return;
    }

    backgroundRef.current = Array.from(document.body.children)
      .filter(
        (element): element is HTMLElement =>
          element instanceof HTMLElement && element !== overlay,
      )
      .map((element) => ({ element, inert: element.inert }));

    backgroundRef.current.forEach(({ element }) => {
      element.inert = true;
    });
  }, []);

  const unlockBackground = useCallback(() => {
    backgroundRef.current.forEach(({ element, inert }) => {
      element.inert = inert;
    });
    backgroundRef.current = [];
  }, []);

  useEffect(
    () => () => {
      unlockScroll();
      unlockBackground();
    },
    [unlockBackground, unlockScroll],
  );

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.registerPlugin(CustomEase);
      const mainEase = CustomEase.create(
        "site-menu",
        "0.65, 0.01, 0.05, 0.99",
      );
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const panels = gsap.utils.toArray<HTMLElement>(
        ".menu-overlay__panel",
        overlay,
      );
      const linkTexts = gsap.utils.toArray<HTMLElement>(
        ".menu-link__text",
        overlay,
      );
      const fades = gsap.utils.toArray<HTMLElement>(
        "[data-menu-fade]",
        overlay,
      );
      const labels = gsap.utils.toArray<HTMLElement>(
        ".menu-btn__label",
        overlay,
      );
      const topbar = overlay.querySelector<HTMLElement>(".menu-overlay__top");
      const sheet = overlay.querySelector<HTMLElement>(".menu-overlay__sheet");
      const portraitMedia = overlay.querySelector<HTMLElement>(
        ".menu-overlay__portrait-media",
      );

      const openTl = gsap.timeline({
        paused: true,
        defaults: { ease: mainEase, duration: 0.9 },
      });

      if (reduced) {
        openTl
          .set(overlay, { autoAlpha: 1 })
          .set(sheet, { yPercent: 0 })
          .set(topbar, { autoAlpha: 1 })
          .set(panels, { yPercent: 0 })
          .set(linkTexts, { yPercent: 0 })
          .set(fades, { autoAlpha: 1, y: 0 })
          .set(labels, { yPercent: -100 })
          .set(portraitMedia, { clipPath: "inset(0% 0% 0% 0%)" });
      } else {
        openTl
          .set(overlay, { autoAlpha: 1 })
          .set(sheet, { yPercent: 0 })
          .fromTo(
            topbar,
            { opacity: 0 },
            { opacity: 1, duration: 0.35 },
            0.14,
          )
          .fromTo(
            panels,
            { yPercent: -101 },
            { yPercent: 0, duration: 0.7, stagger: 0.15 },
            0,
          )
          .fromTo(
            linkTexts,
            { yPercent: 130 },
            { yPercent: 0, duration: 1, stagger: 0.06 },
            0.35,
          )
          .fromTo(
            fades,
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.06 },
            0.6,
          )
          .fromTo(
            labels,
            { yPercent: 0 },
            { yPercent: -100, duration: 0.6, stagger: 0.12 },
            0.2,
          );

        if (portraitMedia) {
          openTl.fromTo(
            portraitMedia,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1,
              ease: "power3.inOut",
            },
            0.55,
          );
        }
      }

      openTlRef.current = openTl;

      const closeTl = gsap.timeline({
        paused: true,
        defaults: { ease: mainEase, duration: 0.7 },
        onComplete: () => {
          // Clear the background lock before announcing the close: listeners
          // (the header's surface probe) must observe an interactive page, not
          // one still marked `inert`, or they read the wrong backdrop.
          unlockBackground();
          unlockScroll();
          const target = triggerRef.current ?? previousFocusRef.current;
          target?.focus();
          previousFocusRef.current = null;
        },
      });

      if (reduced) {
        closeTl
          .to(overlay, { autoAlpha: 0, duration: 0.01 })
          .to(labels, { yPercent: 0, duration: 0.01 }, 0);
      } else {
        closeTl
          .to(labels, { yPercent: 0, duration: 0.5 }, 0)
          .to(sheet, { yPercent: -110, duration: 0.9 }, 0)
          // Opacity only. `autoAlpha` would park an inline `visibility: hidden`
          // on the top bar that the next open — which animates opacity — never
          // clears, so the logo and close button would vanish on every reopen.
          // The overlay's own `autoAlpha: 0` below hides the whole tree anyway.
          .to(topbar, { opacity: 0, duration: 0.22 }, 0.78)
          .to(
            panels,
            {
              yPercent: -101,
              duration: 0.9,
              stagger: 0.06,
            },
            0,
          )
          .set(overlay, { autoAlpha: 0 });
      }

      closeTlRef.current = closeTl;
    }, overlay);

    return () => {
      ctx.revert();
      openTlRef.current = null;
      closeTlRef.current = null;
    };
  }, [mounted, triggerRef, unlockBackground, unlockScroll]);

  useEffect(() => {
    if (!mounted || !overlayRef.current) {
      return;
    }

    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      hasOpenedRef.current = true;
      lockScroll();
      lockBackground(overlayRef.current);
      overlayRef.current.style.visibility = "visible";
      closeTlRef.current?.pause();
      openTlRef.current?.play(0);
      closeButtonRef.current?.focus();
      return;
    }

    if (hasOpenedRef.current) {
      openTlRef.current?.pause();
      closeTlRef.current?.play(0);
    }
  }, [open, mounted, lockBackground, lockScroll]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const overlay = overlayRef.current;
      if (!overlay) {
        return;
      }

      const focusables = Array.from(
        overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!overlay.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div
      ref={overlayRef}
      className="menu-overlay theme-dark"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      data-state={open ? "open" : "closed"}
    >
      <div className="menu-overlay__bg" aria-hidden="true">
        <div className="menu-overlay__panel" />
        <div className="menu-overlay__panel menu-overlay__panel--mid" />
        <div className="menu-overlay__panel" />
      </div>

      <div className="menu-overlay__scroll" data-lenis-prevent>
        <div className="menu-overlay__frame">
          <div className="menu-overlay__top">
            <Link
              className="logo-badge"
              href="/"
              aria-label={`${site.name} — home`}
              onClick={onClose}
            >
              <Image
                src="/asset/logo.png"
                alt={site.name}
                width={285}
                height={120}
              />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              className="menu-btn menu-btn--overlay"
              onClick={onClose}
              aria-label="Close menu"
            >
              <span className="menu-btn__text" aria-hidden="true">
                <span className="menu-btn__label">Menu</span>
                <span className="menu-btn__label">Close</span>
              </span>
            </button>
          </div>

          <div className="menu-overlay__sheet-clip">
            <div className="menu-overlay__sheet">
              <div className="menu-overlay__body">
                <nav className="menu-overlay__nav" aria-label="Primary">
                  <ul className="menu-overlay__list">
                    {site.navigation.primary.map((link) => (
                      <li className="menu-overlay__item" key={link.href}>
                        {link.href.startsWith("mailto:") ? (
                          <a
                            className="menu-link"
                            href={link.href}
                            onClick={onClose}
                          >
                            <span className="menu-link__text">{link.label}</span>
                          </a>
                        ) : (
                          <Link
                            className="menu-link"
                            href={link.href}
                            onClick={onClose}
                          >
                            <span className="menu-link__text">{link.label}</span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="menu-overlay__foot">
                <div className="menu-overlay__legal" data-menu-fade>
                  <p className="menu-overlay__copyright">{site.copyright}</p>
                  <div className="menu-overlay__social">
                    {site.social.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </div>

                <div className="menu-overlay__contact" data-menu-fade>
                  <a
                    className="menu-overlay__email"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                  <p className="menu-overlay__location">
                    Based in {site.location}
                  </p>
                </div>

                <Link
                  className="menu-overlay__portrait"
                  href="/about"
                  onClick={onClose}
                  aria-label="More about Fairuz Fadhil"
                >
                  <span
                    className="menu-overlay__portrait-caption"
                    data-menu-fade
                  >
                    More about me ↗
                  </span>
                  <span className="menu-overlay__portrait-media">
                    <Image
                      src="/asset/beranda-fotoprofile.png"
                      alt="Fairuz Fadhil having coffee at a cafe"
                      fill
                      sizes="140px"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
