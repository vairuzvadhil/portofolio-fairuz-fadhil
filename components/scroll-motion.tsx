"use client";

import { useEffect } from "react";

/* Artwork inside each work card drifts a few pixels against the scroll. */
const WORKS_ART_DRIFT = 2.5;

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
        // Lenis smooth scrolling, synced with ScrollTrigger.
        const lenis = new Lenis({ duration: 1.35, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // The fullscreen menu owns scrolling while it is open.
        const onMenuOpen = () => lenis.stop();
        const onMenuClose = () => lenis.start();
        window.addEventListener("site:menu-open", onMenuOpen);
        window.addEventListener("site:menu-close", onMenuClose);

        const hero = document.querySelector<HTMLElement>(".hero");
        const about = document.querySelector<HTMLElement>(".about");

        if (hero && about) {
          // Intro: the collage gathers from far away into its layout positions.
          gsap.from(".hero-photo__media", {
            x: (_index: number, target: HTMLElement) => {
              const rect = target.getBoundingClientRect();
              return (rect.left + rect.width / 2 - window.innerWidth / 2) * 1.9;
            },
            y: (_index: number, target: HTMLElement) => {
              const rect = target.getBoundingClientRect();
              return (
                (rect.top + rect.height / 2 - window.innerHeight / 2) * 1.9 -
                120
              );
            },
            scale: 0.4,
            autoAlpha: 0,
            duration: 1.15,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "all",
          });

          // Between sections: first every collage photo rolls up and leaves the
          // hero, then the soft light blend (blur + white gradient) takes over,
          // finishing right as the About section reaches the viewport.
          // End of the pinned transition = the moment the About section's top
          // reaches the viewport bottom. Use document coordinates (offsetTop
          // is relative to <main>, which is a positioned wrapper).
          const transitionEnd = () =>
            Math.max(
              1,
              about.getBoundingClientRect().top +
                window.scrollY -
                window.innerHeight,
            );

          const transition = gsap.timeline({
            scrollTrigger: {
              trigger: document.body,
              start: 0,
              end: transitionEnd,
              // 1:1 with the (Lenis-smoothed) scroll so the surface is always
              // white by the moment the About edge appears — even on fast
              // scrolls there is no trailing colour band.
              scrub: true,
            },
          });

          transition.to(
            ".hero-photo",
            {
              y: (_index: number, target: HTMLElement) =>
                -(target.offsetTop + target.offsetHeight + 80),
              ease: "none",
              duration: 0.4,
              stagger: 0.02,
            },
            0,
          );

          // The section's surface colour changes (dark -> white) while a soft
          // gradient sheen settles over it, and the white headline/header fade
          // out — smooth, creativegiants-style.
          transition
            .to(
              hero,
              {
                backgroundColor: "#ffffff",
                ease: "sine.inOut",
                duration: 0.6,
              },
              0.4,
            )
            .to(
              ".hero .hero-text",
              { autoAlpha: 0, ease: "sine.inOut", duration: 0.35 },
              0.4,
            )
            .to(
              ".hero-fade",
              { opacity: 1, ease: "sine.inOut", duration: 0.5 },
              0.4,
            );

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

        // Works index: each card wipes up from its bottom edge, then the
        // label, title and stat settle in underneath the image.
        const worksPage = document.querySelector<HTMLElement>(".works-page");
        if (worksPage) {
          gsap.utils
            .toArray<HTMLElement>(".work-row", worksPage)
            .forEach((row) => {
              const media = row.querySelector<HTMLElement>(".work-media");
              const text = row.querySelectorAll(
                ".work-label, .work-title, .work-stat",
              );
              if (!media) {
                return;
              }

              const chip = row.querySelector<HTMLElement>(".work-chip");
              const chipText = chip?.textContent?.trim().match(/^(\D*)(\d+)(.*)$/);

              const tl = gsap
                .timeline({
                  scrollTrigger: { trigger: row, start: "top 85%", once: true },
                })
                .fromTo(
                  media,
                  { clipPath: "inset(0% 0% 100% 0%)" },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 1.15,
                    ease: "power3.inOut",
                  },
                )
                .from(
                  text,
                  {
                    y: 22,
                    autoAlpha: 0,
                    duration: 0.9,
                    stagger: 0.09,
                    ease: "power2.out",
                  },
                  0.3,
                );

              // Success metric counts up once the stat block has settled in.
              if (chip && chipText) {
                const [, prefix, digits, suffix] = chipText;
                const value = { count: 0 };

                tl.to(
                  value,
                  {
                    count: Number(digits),
                    duration: 1.3,
                    ease: "power2.out",
                    onUpdate: () => {
                      chip.textContent = `${prefix}${Math.round(value.count)}${suffix}`;
                    },
                    onComplete: () => {
                      chip.textContent = `${prefix}${digits}${suffix}`;
                    },
                  },
                  0.55,
                );
              }
            });
        }

        // Case study: section copy settles in and each screenshot wipes up
        // from its bottom edge, matching the work index reveal.
        const caseStudy = document.querySelector<HTMLElement>(".case-study");
        if (caseStudy) {
          gsap.utils
            .toArray<HTMLElement>(".cs-section", caseStudy)
            .forEach((section) => {
              const content = section.querySelectorAll<HTMLElement>(
                ".cs-section__label, .cs-heading, .cs-body, .cs-cards, .cs-pullquote, .cs-goals",
              );

              if (content.length === 0) {
                return;
              }

              gsap.from(content, {
                y: 26,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 82%",
                  once: true,
                },
              });
            });

          gsap.utils
            .toArray<HTMLElement>(".cs-media", caseStudy)
            .forEach((media) => {
              gsap.fromTo(
                media,
                { clipPath: "inset(0% 0% 100% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 1.1,
                  ease: "power3.inOut",
                  scrollTrigger: {
                    trigger: media,
                    start: "top 88%",
                    once: true,
                  },
                },
              );
            });
        }

        return () => {
          window.removeEventListener("site:menu-open", onMenuOpen);
          window.removeEventListener("site:menu-close", onMenuClose);
          gsap.ticker.remove(tick);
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
