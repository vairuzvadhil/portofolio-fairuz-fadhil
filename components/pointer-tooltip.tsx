"use client";

// Client because the tooltip follows the pointer and needs focus/blur state.
import { useEffect, useState, type RefObject } from "react";

/**
 * Pointer-following tooltip state shared by every hover hint that tracks the
 * cursor (Figma `tooltip-role`, `tooltip-bkkbn`). The tooltip opens on
 * enter/focus — at the cursor on hover, under the anchor on focus. The caller
 * owns the anchor ref and passes it in, so this hook hands back only plain
 * state and handlers (a ref in the return value reads as ref-during-render).
 */
export function usePointerTooltip(anchorRef: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerMove(event: PointerEvent) {
      setPosition({ x: event.clientX, y: event.clientY });
    }

    document.addEventListener("pointermove", onPointerMove);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, [open]);

  const openAtAnchor = () => {
    const rect = anchorRef.current?.getBoundingClientRect();
    if (rect) {
      setPosition({ x: rect.left, y: rect.bottom + 10 });
    }
    setOpen(true);
  };

  return {
    open,
    position,
    onPointerEnter: () => setOpen(true),
    onPointerLeave: () => setOpen(false),
    onFocus: openAtAnchor,
    onBlur: () => setOpen(false),
  };
}
