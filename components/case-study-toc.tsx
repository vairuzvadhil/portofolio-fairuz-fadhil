"use client";

import { useEffect, useRef, useState } from "react";
import { caseStudyContent } from "@/components/case-study-content";

export type TocItem = {
  id: string;
  label: string;
};

const ACTIVE_LINE = 160;

function useActiveSection(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => ({ item, element: document.getElementById(item.id) }))
      .filter(
        (entry): entry is { item: TocItem; element: HTMLElement } =>
          entry.element !== null,
      );

    if (sections.length === 0) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string | null = null;

      for (const { item, element } of sections) {
        if (element.getBoundingClientRect().top <= ACTIVE_LINE) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (frame !== 0) {
        return;
      }
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return activeId;
}

export function CaseStudyToc({ items }: { items: TocItem[] }) {
  const activeId = useActiveSection(items);

  return (
    <aside className="cs-toc" aria-label="Table of Content">
      <p className="cs-toc__label">Table of Content</p>
      <nav aria-label="Case study sections">
        <ol className="cs-toc__list">
          {items.map((item) => {
            const active = item.id === activeId;

            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                >
                  <span className="cs-toc__text">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}

export function CaseStudyMobileToc({ items }: { items: TocItem[] }) {
  const activeId = useActiveSection(items);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeLabel = items.find((item) => item.id === activeId)?.label;
  const visibleLabel = activeLabel ?? caseStudyContent.toc.fallbackLabel;
  const panelId = "cs-mobile-toc-panel";

  // The header stays put on case studies, so the bar simply pins below it —
  // no scroll-following is needed here.
  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    }

    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (
        root &&
        event.target instanceof Node &&
        !root.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="cs-mobile-toc" ref={rootRef} data-open={open}>
      <div className="cs-mobile-toc__scrim" aria-hidden="true" />
      <button
        type="button"
        className="cs-mobile-toc__bar"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Table of contents${activeLabel ? ` — ${activeLabel}` : ""}`}
        onClick={() => setOpen((current) => !current)}
      >
        <svg
          className="cs-mobile-toc__icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h13M3 12h9M3 18h5" />
          <path d="M18 9v9m-3-3 3 3 3-3" />
        </svg>
        <span className="cs-mobile-toc__label">{visibleLabel}</span>
        <span className="cs-mobile-toc__chevron" aria-hidden="true" />
      </button>

      <div
        className="cs-mobile-toc__panel"
        id={panelId}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Case study sections">
          <ol className="cs-mobile-toc__list">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={
                    item.id === activeId ? "location" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  <span className="cs-toc__text">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
