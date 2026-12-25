"use client";

import { useLayoutEffect, type RefObject } from "react";

/** Per-row delay; capped so long lists still finish quickly. */
const STEP_MS = 45;
const MAX_DELAY_MS = 270;

/**
 * Re-plays a gentle staggered entrance on the container's list rows (`li`,
 * or the empty-state `p`) whenever `key` changes — used when a filter swaps
 * the list. Each row fades in and rises 8px with a small delay after the
 * previous one, so the new set "settles" in rather than popping in at once.
 * Runs before paint (layout effect) so rows never flash; skipped when the
 * user prefers reduced motion. Web Animations API: no global CSS needed.
 */
export function useStaggerEnter(ref: RefObject<HTMLElement | null>, key: unknown) {
  useLayoutEffect(() => {
    const container = ref.current;
    if (!container || typeof container.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = Array.from(container.querySelectorAll<HTMLElement>(":scope li, :scope > p"));
    const animations = rows.map((row, index) =>
      row.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 520,
          delay: Math.min(index * STEP_MS, MAX_DELAY_MS),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        }
      )
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [ref, key]);
}
