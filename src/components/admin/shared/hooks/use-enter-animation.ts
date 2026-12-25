"use client";

import { useLayoutEffect, type RefObject } from "react";

/**
 * Plays `keyframes` on the element whenever `key` changes (and on mount),
 * using the Web Animations API so no global CSS is needed.
 * Started in a layout effect, i.e. before the browser paints, so the element
 * never flashes in its final state first.
 * Skipped entirely when the user prefers reduced motion.
 */
export function useEnterAnimation(
  ref: RefObject<HTMLElement | null>,
  key: unknown,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions = { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(keyframes, options);
    return () => animation.cancel();
    // keyframes/options are static literals at call sites; only `key` should retrigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, key]);
}
