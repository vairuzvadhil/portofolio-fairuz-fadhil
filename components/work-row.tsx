"use client";

// Client because the hint follows the pointer and needs focus/blur state.
import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { usePointerTooltip } from "./pointer-tooltip";
import type { Project } from "./case-study-model";

type WorkRowProps = {
  work: Project;
  headingLevel?: 2 | 3;
};

export function WorkRow({ work, headingLevel = 3 }: WorkRowProps) {
  const stat = work.stats?.[0];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const href = work.hasCaseStudy ? `/works/${work.slug}` : undefined;

  // A locked project has no route yet. Hovering (or focusing) the row shows a
  // "Coming soon" hint beside the cursor, the same hint pattern as the team
  // role tooltip. Kept on the row itself, so it is discoverable without a link.
  const rowRef = useRef<HTMLElement>(null);
  const hint = usePointerTooltip(rowRef);
  const showHint = work.locked;

  const rowHintProps = showHint
    ? {
        tabIndex: 0,
        "aria-describedby": hint.open ? "work-hint-tooltip" : undefined,
        onPointerEnter: hint.onPointerEnter,
        onPointerLeave: hint.onPointerLeave,
        onFocus: hint.onFocus,
        onBlur: hint.onBlur,
      }
    : {};

  return (
    <article
      className={`work-row${showHint ? " work-row--locked" : ""}`}
      ref={showHint ? rowRef : undefined}
      {...rowHintProps}
    >
      <div className="work-media">
        <div className={`media-${work.media.kind}`}>
          <Image
            src={work.media.src}
            alt={work.media.alt}
            width={work.media.width}
            height={work.media.height}
            sizes={work.media.sizes}
          />
        </div>
      </div>
      <div className="work-text">
        <p className="work-label text-label">{work.client}</p>
        <Heading className="work-title">
          {href ? <Link href={href}>{work.cardTitle}</Link> : work.cardTitle}
        </Heading>
        {stat ? (
          <div className="work-stat">
            <span className="work-chip">{stat.value}</span>
            <p className="work-caption">{stat.caption}</p>
          </div>
        ) : null}
        {work.locked ? (
          <LockSimple
            className="work-lock"
            size={24}
            weight="regular"
            aria-label="Case study not published yet"
          />
        ) : null}
      </div>
      {showHint && hint.open ? (
        <span
          className="work-hint-tooltip"
          id="work-hint-tooltip"
          role="tooltip"
          style={{
            left: `${hint.position.x + 14}px`,
            top: `${hint.position.y + 14}px`,
          }}
        >
          Coming soon
        </span>
      ) : null}
    </article>
  );
}
