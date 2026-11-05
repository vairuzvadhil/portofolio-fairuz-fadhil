"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Testimonial = { role: string; quote: string };

const STACK_GAP = 14;

export function TestimonialDeck({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLElement | null>>([]);
  const gsapRef = useRef<typeof import("gsap").gsap | null>(null);

  const total = items.length;

  const layout = useCallback((nextActive: number, duration = 0.7) => {
    const gsap = gsapRef.current;
    if (!gsap) {
      return;
    }
    const cards = cardsRef.current.filter(Boolean) as HTMLElement[];
    cards.forEach((card, index) => {
      const offset = (index - nextActive + cards.length) % cards.length;
      gsap.to(card, {
        y: offset * STACK_GAP,
        scale: 1 - offset * 0.035,
        rotation: offset === 0 ? 0 : (offset % 2 === 0 ? 1 : -1) * offset * 0.6,
        autoAlpha: offset === 0 ? 1 : 0.6,
        zIndex: cards.length - offset,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, []);

  // Load GSAP on the client and position the deck without animation.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { gsap } = await import("gsap");
      if (cancelled) {
        return;
      }
      gsapRef.current = gsap;
      layout(0, 0);
    })();
    return () => {
      cancelled = true;
    };
  }, [layout]);

  useEffect(() => {
    layout(active);
  }, [active, layout]);

  // Subtle entrance when the deck reaches the viewport.
  useEffect(() => {
    const element = deckRef.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (direction: number) => {
      setActive((current) => (current + direction + total) % total);
    },
    [total],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <div
      ref={deckRef}
      className={`cs-deck${inView ? " is-in" : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Testimoni pengguna"
      onKeyDown={handleKeyDown}
    >
      <div className="cs-deck__stack">
        {items.map((item, index) => (
          <figure
            key={item.role}
            ref={(element) => {
              cardsRef.current[index] = element;
            }}
            className="cs-testimonial"
            aria-hidden={index !== active || undefined}
          >
            <figcaption className="cs-testimonial__role">
              {item.role}
            </figcaption>
            <blockquote>
              <p>&ldquo;{item.quote}&rdquo;</p>
            </blockquote>
          </figure>
        ))}
      </div>

      <div className="cs-deck__nav">
        <button
          type="button"
          className="cs-deck__btn"
          onClick={() => go(-1)}
          aria-label="Testimoni sebelumnya"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M15 5 8 12l7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <p className="cs-deck__count" aria-live="polite">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
        <button
          type="button"
          className="cs-deck__btn"
          onClick={() => go(1)}
          aria-label="Testimoni berikutnya"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="m9 5 7 7-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
