"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

/** Height of the soft white fade at a clipped edge. */
const FADE_PX = 28;

/** Fade only the edges that actually hide content. */
function edgeMask(fadeTop: boolean, fadeBottom: boolean): string {
  return `linear-gradient(to bottom, ${fadeTop ? "transparent" : "#000"} 0, #000 ${FADE_PX}px, #000 calc(100% - ${FADE_PX}px), ${fadeBottom ? "transparent" : "#000"} 100%)`;
}

/**
 * Scroll area with a hidden scrollbar whose top/bottom edge fades out softly
 * while there is more content that way (the dashboard activity-log look).
 *
 * Spread `scrollProps` on the scrolling element and add
 * `SCROLL_FADE_CLASSNAME` to its classes.
 */
export function useScrollFade<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const top = el.scrollTop > 1;
    const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    setEdges((current) =>
      current.top === top && current.bottom === bottom ? current : { top, bottom }
    );
  }, []);

  // ResizeObserver also fires once on observe, which sets the initial edges.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [update]);

  const mask = edgeMask(edges.top, edges.bottom);
  const style: CSSProperties = { maskImage: mask, WebkitMaskImage: mask };

  return { scrollProps: { ref, onScroll: update, style } };
}

/** Hides the scrollbar in every engine while keeping wheel / touch / keyboard scrolling. */
export const SCROLL_FADE_CLASSNAME =
  "overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
