"use client";

// Client because the stack is a motion.dev drag surface with an
// IntersectionObserver-gated autoplay.
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "@phosphor-icons/react";

export type Testimonial = {
  role: string;
  paragraphs: string[];
  tone: "merchant" | "operations" | "reviewer";
};

/** 25s per slide: long enough to read a full quote without rushing. The
    progress bar drives this — its animation completes, then the next card
    takes the front. */
const AUTOPLAY_MS = 25000;

/** Swipe distance that counts as a card change. */
const SWIPE_THRESHOLD = 80;

/* Figma Group 146 (stage 913x814): the three cards are fanned around the
   centre, not lifted in a column. The front card rests a touch below centre;
   the two behind it tilt away — 3deg to the left, -2deg to the right — and
   stay fully opaque. Sizes live in CSS (`[data-depth]`); motion.dev owns only
   the spatial transform, so the two never fight over a property. */
const DESKTOP_SHAPES = [
  { x: 0, y: 34, rotate: 0 },
  { x: -55, y: 16, rotate: 3 },
  { x: 62, y: -20, rotate: -2 },
];

/* On a phone the cards share one grid cell, so an x offset would push a corner
   off the screen. The fan comes from the card widths instead (the front card is
   narrower, the two behind it wider — see the mobile CSS), so here only a light
   tilt differs. The tilt is gentler than desktop's ±3 so a corner never reaches
   the viewport edge at 320px. */
const MOBILE_SHAPES = [
  { x: 0, y: 0, rotate: 0 },
  { x: 0, y: 0, rotate: 2 },
  { x: 0, y: 0, rotate: -1.5 },
];

const SPRING = { type: "spring", stiffness: 240, damping: 28 } as const;

export function TestimonialDeck({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const reduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const total = items.length;

  /* Carousel interaction lives only inside the section: it starts when the
     deck is well in view and pauses the moment the reader scrolls past. */
  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (direction: number) => {
      setActive((current) => (current + direction + total) % total);
    },
    [total],
  );

  const running = inView && !paused && !reduced;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  const shapes = desktop ? DESKTOP_SHAPES : MOBILE_SHAPES;

  return (
    <div className="cs-deck" ref={rootRef}>
      <div
        className="cs-deck__stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Testimoni pengguna"
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          className="cs-deck__arrow"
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

        <div className="cs-deck__stack">
          {items.map((item, index) => {
            const depth = (index - active + total) % total;
            const shape = shapes[Math.min(depth, shapes.length - 1)];
            const isFront = depth === 0;

            return (
              <motion.figure
                key={item.role}
                className="cs-testimonial"
                data-depth={Math.min(depth, shapes.length - 1)}
                data-tone={item.tone}
                data-active={isFront || undefined}
                aria-hidden={isFront ? undefined : true}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_event, info) => {
                  if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
                    go(info.offset.x < 0 ? 1 : -1);
                  }
                }}
                initial={false}
                animate={shape}
                transition={reduced ? { duration: 0 } : SPRING}
                style={{ zIndex: total - depth }}
              >
                <figcaption className="cs-testimonial__role">
                  {item.role}
                </figcaption>
                <blockquote>
                  {item.paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      {i === 0 ? "\u201c" : ""}
                      {paragraph}
                      {i === item.paragraphs.length - 1 ? "\u201d" : ""}
                    </p>
                  ))}
                </blockquote>
              </motion.figure>
            );
          })}
        </div>

        <button
          type="button"
          className="cs-deck__arrow"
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

      <div className="cs-deck__controls">
        <div
          className="cs-deck__progress"
          data-running={running || undefined}
          style={
            { "--cs-deck-duration": `${AUTOPLAY_MS}ms` } as React.CSSProperties
          }
          aria-hidden="true"
        >
          {items.map((item, index) => {
            const isActive = index === active;

            return (
              <span
                key={item.role}
                className={`cs-deck__segment${isActive ? " is-active" : ""}`}
              >
                {/* The active slide is a bar that fills over the autoplay
                    window; the others are plain dots (Figma node 1365:538).
                    Keying on `active` restarts the fill whenever the front card
                    changes. */}
                {isActive ? (
                  <span
                    key={active}
                    className="cs-deck__fill"
                    onAnimationEnd={() => go(1)}
                  />
                ) : null}
              </span>
            );
          })}
        </div>

        <button
          type="button"
          className="cs-deck__pause"
          onClick={() => setPaused((current) => !current)}
          aria-pressed={paused}
          aria-label={paused ? "Putar testimoni" : "Jeda testimoni"}
        >
          {paused ? (
            <Play size={24} weight="fill" aria-hidden="true" />
          ) : (
            <Pause size={24} weight="fill" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="cs-sr-only" aria-live="polite">
        Testimoni {active + 1} dari {total}
      </p>
    </div>
  );
}
