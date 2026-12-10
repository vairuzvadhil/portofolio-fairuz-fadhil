"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/* Artwork inside each work card drifts a few pixels against the scroll. */
const WORKS_ART_DRIFT = 2.5;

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

          // `page-transition.tsx` raises the curtain before the router pushes
          // the destination, so this effect runs while an opaque cover still
          // fills the viewport. Playing the rise immediately spends most of it
          // behind the cover: the artwork is already halfway up when the
          // curtain lifts, and the parts that stagger in last are still
          // invisible — the reported "only some of them appear, and not from
          // below". On a direct load there is no cover, so it plays at once.
          const covered = document.documentElement.dataset.curtain;

          if (covered) {
            // Hold the start pose on the covered stage, then play once the
            // curtain has fully lifted so the entrance matches a refresh. The
            // cover is opaque while we wait, so no visitor ever sees a blank
            // hero; the timer releases the rise even if the event never lands.
            let fallback = 0;
            const play = () => {
              window.clearTimeout(fallback);
              window.removeEventListener("site:curtain-settled", play);
              gsap.to(riseTargets, riseTo);
            };
            fallback = window.setTimeout(play, 2000);
            window.addEventListener("site:curtain-settled", play);
            releaseRise = () => {
              window.clearTimeout(fallback);
              window.removeEventListener("site:curtain-settled", play);
              // The artwork must never stay invisible because the page went
              // away mid-entrance.
              gsap.set(riseTargets, { clearProps: "all" });
            };
          } else {
            gsap.to(riseTargets, riseTo);
          }
        }

        const hero = document.querySelector<HTMLElement>(".hero");

        if (hero) {
          const canvas = hero.querySelector<HTMLElement>(".hero-canvas");

          /* Resolve a design token to its computed value, so the timeline never
             hard-codes a colour. */
          const token = (name: string) =>
            getComputedStyle(document.documentElement)
              .getPropertyValue(name)
              .trim();

          /* The plates are painted immediately (no hidden pre-state), so the
             collage is visible the moment the page loads. The timeline only
             takes them away as the page scrolls. */
          const transition = gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              // The stage is sticky for exactly (hero height − one viewport), so
              // the exit plays out over the pinned screen and finishes the
              // moment the stage unpins into About. Any longer and the second
              // half of the animation would run while the hero is already
              // sliding off screen. On a short phone the hero flows instead of
              // pinning, so the distance can be near zero — clamp it so the
              // trigger always has a real range to scrub across.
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
          // one — does the surface turn white and the copy invert with it. The
          // copy is pinned, so it never leaves the screen: it changes colour
          // instead, which is the transition the reference plays. Without the
          // flip the white text would be sitting on the white surface.
          transition
            .to(
              hero,
              {
                backgroundColor: token("--color-neutral-00"),
                ease: "sine.inOut",
                duration: 0.25,
              },
              0.95,
            )
            .to(
              [".hero-eyebrow", ".hero-headline"],
              {
                color: token("--color-neutral-11"),
                ease: "sine.inOut",
                duration: 0.25,
              },
              0.95,
            )
            .to(
              ".hero-cta",
              {
                backgroundColor: token("--color-neutral-12"),
                color: token("--color-neutral-00"),
                ease: "sine.inOut",
                duration: 0.25,
              },
              0.95,
            )
            .to(
              ".hero-fade",
              { opacity: 1, ease: "sine.inOut", duration: 0.25 },
              0.95,
            );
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
