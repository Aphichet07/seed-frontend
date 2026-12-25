"use client";

import { SCROLL_FADE_CLASSNAME, useScrollFade } from "../hooks/use-scroll-fade";

/**
 * Keyboard-focusable scroll region with a hidden scrollbar and soft top/bottom
 * fades (see useScrollFade). The content inside is rendered on the server;
 * only the edge tracking runs in the browser.
 */
export function AdminScrollFadeArea({
  label,
  className = "",
  children,
}: {
  /** Accessible name of the region. */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { scrollProps } = useScrollFade();
  return (
    <div
      {...scrollProps}
      role="region"
      aria-label={label}
      tabIndex={0}
      className={`${className} ${SCROLL_FADE_CLASSNAME}`}
    >
      {children}
    </div>
  );
}
