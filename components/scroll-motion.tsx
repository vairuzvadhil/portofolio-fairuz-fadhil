"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/* Artwork inside each work card drifts a few pixels against the scroll. */
const WORKS_ART_DRIFT = 2.5;

/* The hero rise waits for its artwork to be paintable before it plays. A cold
   load asks the image optimizer for a freshly built file, which can take a
   second or two, so this cap keeps a slow or broken asset from parking the
   hero at opacity 0 for good. */
const ART_READY_MS = 2500;

/* The curtain announces its lift; this is only the net for a missed event. */
const CURTAIN_FALLBACK_MS = 2000;

/* The live smooth-scroll instance. A route change needs to stop its inertia and
   zero it before the new page mounts, or the old page's momentum is written back
   over the new page's top (see page-transition.tsx). One page owns one instance
   at a time; it is cleared when that instance is destroyed. */
let activeLenis: Lenis | null = null;

/* Drop any momentum and jump to the top. An immediate `scrollTo` sets the
   animated/target scrolls to 0 and stops the animation in one step; `force`
   bypasses Lenis's stopped/locked short-circuit, so this still lands while the
   fullscreen menu holds the lock. */
export function resetScrollPosition() {
  activeLenis?.scrollTo(0, { immediate: true, force: true });
}

export function ScrollMotion() {
  useEffect(() => {
    let revert: (() => void) | undefined;
    let disposed = false;

    async function setup() {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed) {
        return;
      }
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Lenis smooth scrolling, synced with ScrollTrigger. `stopInertiaOnNavigate`
        // drops the momentum on an internal link click, so inertia from the page
        // we are leaving cannot keep scrolling the page we arrive on.
        const lenis = new Lenis({
          duration: 1.35,
          smoothWheel: true,
          stopInertiaOnNavigate: true,
        });
        activeLenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // The fullscreen menu owns scrolling while it is open.
        const onMenuOpen = () => lenis.stop();
        const onMenuClose = () => lenis.start();
        window.addEventListener("site:menu-open", onMenuOpen);
        window.addEventListener("site:menu-close", onMenuClose);

        // Releases the hero rise that is waiting for the curtain to lift.
        let releaseRise: (() => void) | undefined;

        // Tears down the hero scroll motion for the current layout.
        let releaseHero: (() => void) | undefined;

        // The case-study hero artwork rises from the bottom edge of the hero
        // into place. DSAI owns a collage of parts; Cazbox owns a single framed
        // screenshot. Both share the same "emerge from below" motion: one
        // tween with no ScrollTrigger runs once per mount and hands control
        // back to CSS; the reduced-motion guard means no-motion visitors always
        // see the settled artwork.
        const heroMedia = document.querySelector<HTMLElement>(".cs-hero__media");
        const collage = document.querySelector<HTMLElement>(".cs-hero__collage");

        if (heroMedia || collage) {
          const heroRect = (heroMedia ?? collage)
            ?.closest<HTMLElement>(".cs-hero")
            ?.getBoundingClientRect();
          const originY = heroRect ? heroRect.bottom : window.innerHeight;

          const riseTargets = collage
            ? ".cs-hero__part"
            : ".cs-hero__media > img";

          // The start pose: the artwork sits just below the hero's bottom edge
          // and is fully transparent. `opacity` only — `autoAlpha` would also
          // set `visibility: hidden`, which takes the artwork out of the
          // accessibility tree while it waits.
          const riseFrom = {
            y: (_index: number, target: HTMLElement) => {
              const rect = target.getBoundingClientRect();
              return originY - rect.top + 32;
            },
            opacity: 0,
          };

          const riseTo = {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out" as const,
            stagger: 0.08,
            clearProps: "all",
          };

          gsap.set(riseTargets, riseFrom);

          /* Two gates hold the start pose until the entrance would actually be
             seen.
           *
           * 1. The artwork must be paintable. A cold load asks the image
           *    optimizer for a freshly built file, which can take a second or
           *    two; a tween running in the meantime animates an empty box and
           *    the artwork then pops in already settled. That is the reported
           *    "no rise when I go straight to the page, but a refresh plays
           *    it" — the refresh has the optimised image cached.
           * 2. On a client navigation the curtain must have lifted, or the
           *    entrance spends itself behind an opaque cover.
           *
           * Both waits are capped so the hero can never stay invisible. */
          const artwork = [
            ...document.querySelectorAll<HTMLElement>(riseTargets),
          ]
            .flatMap((node) =>
              node instanceof HTMLImageElement
                ? [node]
                : [...node.querySelectorAll("img")],
            )
            .filter(
              (node): node is HTMLImageElement =>
                node instanceof HTMLImageElement,
            );

          let cancelled = false;
          let painted = artwork.length === 0;
          let lifted = !document.documentElement.dataset.curtain;
          let paintTimer = 0;
          let curtainTimer = 0;

          const play = () => {
            window.clearTimeout(paintTimer);
            window.clearTimeout(curtainTimer);
            window.removeEventListener("site:curtain-settled", onSettled);
            gsap.to(riseTargets, riseTo);
          };

          const maybePlay = () => {
            if (cancelled || !painted || !lifted) return;
            play();
          };

          function onSettled() {
            lifted = true;
            maybePlay();
          }

          // The artwork must never stay invisible because the page went away
          // mid-entrance.
          releaseRise = () => {
            cancelled = true;
            window.clearTimeout(paintTimer);
            window.clearTimeout(curtainTimer);
            window.removeEventListener("site:curtain-settled", onSettled);
            gsap.set(riseTargets, { clearProps: "all" });
          };

          Promise.all(
            artwork.map((image) => image.decode().catch(() => undefined)),
          ).then(() => {
            painted = true;
            maybePlay();
          });

          paintTimer = window.setTimeout(() => {
            painted = true;
            maybePlay();
          }, ART_READY_MS);

          if (lifted) {
            maybePlay();
          } else {
            curtainTimer = window.setTimeout(onSettled, CURTAIN_FALLBACK_MS);
            window.addEventListener("site:curtain-settled", onSettled);
          }
        }

        const hero = document.querySelector<HTMLElement>(".hero");

        if (hero) {
          /* Resolve a design token to its computed value, so the motion never
             hard-codes a colour. */
          const token = (name: string) =>
            getComputedStyle(document.documentElement)
              .getPropertyValue(name)
              .trim();

          /* The surface turns white and the copy inverts with it. */
          const paintWhite = (
            timeline: ReturnType<typeof gsap.timeline>,
            at: number,
          ) => {
            timeline
              .to(
                hero,
                {
                  backgroundColor: token("--color-neutral-00"),
                  ease: "sine.inOut",
                  duration: 0.25,
                },
                at,
              )
              .to(
                [".hero-eyebrow", ".hero-headline"],
                {
                  color: token("--color-neutral-11"),
                  ease: "sine.inOut",
                  duration: 0.25,
                },
                at,
              )
              .to(
                ".hero-cta",
                {
                  backgroundColor: token("--color-neutral-12"),
                  color: token("--color-neutral-00"),
                  ease: "sine.inOut",
                  duration: 0.25,
                },
                at,
              )
              .to(
                ".hero-fade",
                { opacity: 1, ease: "sine.inOut", duration: 0.25 },
                at,
              );
          };

          /* The hero reads two ways. The Figma phone frame (1510:2700) is one
             long column, so on a phone each plate is revealed as it comes up —
             a long, soft ease that never snaps past, and only what the reader is
             looking at moves. From 768px up the stage pins and the plates roll
             away from the copy. */
          const heroMm = gsap.matchMedia();

          heroMm.add("(max-width: 767px)", () => {
            /* Same motion language as the wide layout — every plate travels up
               and fades. The phone frame (1510:2700) is one long column, so a
               plate plays its turn as it crosses the screen rather than every
               plate leaving a pinned stage at once. */
            /* 05 and the note are simply there — no fade. The first four take
               their turns. */
            gsap.utils
              .toArray<HTMLElement>(".hero-photo")
              .filter(
                (plate) =>
                  plate.dataset.heroPlate !== "e" &&
                  plate.dataset.heroPlate !== "note",
              )
              .forEach((plate) => {
              /* A plate already on screen when the page lands must start
                 settled: only its exit is scrubbed. A plate further down rises
                 in first, then leaves. */
              const onFirstScreen =
                plate.getBoundingClientRect().top < window.innerHeight;

              const turn = gsap.timeline({
                scrollTrigger: {
                  trigger: plate,
                  start: onFirstScreen ? "top top" : "top 92%",
                  end: onFirstScreen
                    ? () => `+=${plate.offsetHeight + 220}`
                    : "bottom top",
                  scrub: 1,
                },
              });

              if (!onFirstScreen) {
                turn.fromTo(
                  plate,
                  { y: 64, opacity: 0 },
                  { y: 0, opacity: 1, ease: "none", duration: 0.35 },
                );
              }

              turn.to(plate, { y: -140, opacity: 0, ease: "none", duration: 0.65 });
            });

            /* The surface whitens once the last plate has left, then the
               canvas's own bottom padding gives a beat before About. */
            /* Pin the copy exactly where it sits in the flow. Sticky's `top`
               is a viewport offset, so deriving it from the element's own
               offset means it never drifts — and because 03 and 01 come before
               it, it holds just below them instead of colliding with them. */
            const copy = hero.querySelector<HTMLElement>(".hero-text");
            const pinCopy = () => {
              if (!copy) return;
              /* `offsetTop` resolves against an offset parent that is not the
                 hero, so measure from the hero's own box instead. Only at the
                 top of the page: while pinned the rect already includes the
                 sticky offset. */
              if (window.scrollY > 0) return;
              copy.style.top = "";
              const heroTop = hero.getBoundingClientRect().top;
              const copyTop = copy.getBoundingClientRect().top;
              copy.style.top = `${Math.round(copyTop - heroTop)}px`;
            };

            pinCopy();
            window.requestAnimationFrame(pinCopy);
            window.addEventListener("resize", pinCopy);

            /* The surface whitens once the last plate has left, then the
               canvas's own bottom padding gives a beat before About. */
            const lastPlate = hero.querySelector<HTMLElement>(
              ".hero-photo--note",
            );

            const flip = gsap.timeline({
              scrollTrigger: {
                trigger: lastPlate ?? hero,
                start: "bottom top",
                end: 240,
                scrub: 0.6,
              },
            });

            paintWhite(flip, 0);

            return () => {
              window.removeEventListener("resize", pinCopy);
              if (copy) copy.style.top = "";
            };
          });

          heroMm.add("(min-width: 768px)", () => {
            const canvas = hero.querySelector<HTMLElement>(".hero-canvas");

            /* The plates are painted immediately (no hidden pre-state), so the
               collage is visible the moment the page loads. The timeline only
               takes them away as the page scrolls. */
            const transition = gsap.timeline({
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                // The stage is sticky for exactly (hero height − one viewport),
                // so the exit plays out over the pinned screen and finishes the
                // moment the stage unpins into About. On a short viewport the
                // distance can be near zero — clamp it so the trigger always has
                // a real range to scrub across.
                end: () =>
                  `+=${Math.max(hero.offsetHeight - window.innerHeight, window.innerHeight * 0.5)}`,
                // 1:1 with the (Lenis-smoothed) scroll so the exit can never lag
                // behind the scroll position at any speed.
                scrub: true,
              },
            });

            // Exit: each plate rises past the stage top, one after another in
            // reading order. The tween targets the plate, not the image, so each
            // number rolls away with its photo. The stagger is wide enough that
            // the plates leave one by one rather than in a single blur.
            transition.to(
              ".hero-photo",
              {
                y: (_index: number, target: HTMLElement) => {
                  const plate = target.getBoundingClientRect();
                  const frame = canvas?.getBoundingClientRect();
                  const origin = frame ? frame.top : 0;
                  return -(plate.top - origin + plate.height + 80);
                },
                opacity: 0,
                ease: "none",
                duration: 0.26,
                stagger: 0.1,
                from: "start",
              },
              0.04,
            );

            // Only once every plate has left — with a clear gap behind the last
            // one — does the surface turn white and the copy invert with it.
            paintWhite(transition, 0.95);
          });

          releaseHero = () => heroMm.revert();
        }

        const about = document.querySelector<HTMLElement>(".about");

        if (about) {
          // About copy settles in as the light panel arrives.
          gsap.from(".about-lead, .about-body", {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".about",
              start: "top 80%",
              once: true,
            },
          });
        }

        // Works index rows render settled: no wipe, no staggered text, no
        // counter. The card is fully readable the moment it arrives, so a
        // direct visit and a client-side navigation show the same thing.

        // Case studies render their content in place. Copy and screenshots are
        // not revealed on scroll: the recording is the motion on those pages,
        // and a reveal that starts at opacity 0 or a clipped box would hide
        // the narrative whenever the observer never fires.

        return () => {
          window.removeEventListener("site:menu-open", onMenuOpen);
          window.removeEventListener("site:menu-close", onMenuClose);
          releaseRise?.();
          releaseHero?.();
          gsap.ticker.remove(tick);
          if (activeLenis === lenis) {
            activeLenis = null;
          }
          lenis.destroy();
        };
      });

      // Work artwork drifts gently inside its card, slower than the page.
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils
            .toArray<HTMLElement>(".works-page .work-row")
            .forEach((row) => {
              const art = row.querySelector<HTMLElement>(".work-media img");
              if (!art) {
                return;
              }

              gsap.fromTo(
                art,
                { yPercent: WORKS_ART_DRIFT },
                {
                  yPercent: -WORKS_ART_DRIFT,
                  ease: "none",
                  scrollTrigger: {
                    trigger: row,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.2,
                  },
                },
              );
            });
        },
      );

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      revert = () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    }

    setup();

    return () => {
      disposed = true;
      revert?.();
    };
  }, []);

  return null;
}
