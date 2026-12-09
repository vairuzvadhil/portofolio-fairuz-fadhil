"use client";

// Client because the tooltip follows the pointer and needs focus/blur state.
import { useRef } from "react";
import { usePointerTooltip } from "./pointer-tooltip";

/**
 * A team member name. Always underlined; when a role is given, hovering (or
 * focusing) the name shows a tooltip beside the cursor with the name on the
 * first line and the role underneath (Figma `tooltip-role`).
 */
export function TeamMember({ name, role }: { name: string; role?: string }) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tooltip = usePointerTooltip(anchorRef);

  if (!role) {
    return <span className="cs-meta__member">{name}</span>;
  }

  return (
    <>
      <span
        className="cs-meta__member"
        ref={anchorRef}
        tabIndex={0}
        aria-describedby={tooltip.open ? "cs-team-tooltip" : undefined}
        onPointerEnter={tooltip.onPointerEnter}
        onPointerLeave={tooltip.onPointerLeave}
        onFocus={tooltip.onFocus}
        onBlur={tooltip.onBlur}
      >
        {name}
      </span>
      {tooltip.open ? (
        <span
          className="cs-team-tooltip"
          id="cs-team-tooltip"
          role="tooltip"
          style={{
            left: `${tooltip.position.x + 14}px`,
            top: `${tooltip.position.y + 14}px`,
          }}
        >
          <span className="cs-team-tooltip__name">{name}</span>
          <span className="cs-team-tooltip__role">{role}</span>
        </span>
      ) : null}
    </>
  );
}
