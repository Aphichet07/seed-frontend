"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AdminIcon } from "./shell/AdminIcons";
import { useEnterAnimation } from "./use-enter-animation";
import { SCROLL_FADE_CLASSNAME, useScrollFade } from "./use-scroll-fade";

interface AdminDialogProps {
  title: string;
  subtitle?: React.ReactNode;
  /** Accessible name of the × button. */
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
  /** Pinned under the scroll area (e.g. the Send button). */
  footer?: React.ReactNode;
  /** Tailwind max-width class of the panel. */
  widthClassName?: string;
}

/**
 * Modal shell for the admin console.
 * - Portal into <body> so it sits above the sidebar; the page behind is
 *   dimmed and blurred.
 * - One scroll area for title + body. The rounded-square × lives inside it,
 *   so it scrolls away with the title instead of floating over the content.
 * - Hidden scrollbar with soft fading edges (same as the dashboard activity log).
 * - Closes with ×, Escape or a click on the backdrop; locks page scroll and
 *   returns focus to whatever opened it.
 */
export function AdminDialog({
  title,
  subtitle,
  closeLabel,
  onClose,
  children,
  footer,
  widthClassName = "max-w-[560px]",
}: AdminDialogProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const { scrollProps } = useScrollFade();

  useEnterAnimation(backdropRef, "open", [{ opacity: 0 }, { opacity: 1 }], {
    duration: 220,
    easing: "ease-out",
  });
  useEnterAnimation(panelRef, "open", [
    { opacity: 0, transform: "translateY(16px) scale(0.97)" },
    { opacity: 1, transform: "translateY(0) scale(1)" },
  ]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    (
      panel?.querySelector<HTMLElement>("input, textarea, select") ??
      panel?.querySelector<HTMLElement>("button")
    )?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[var(--color-secondary)]/30 backdrop-blur-md"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-[20px] bg-[var(--color-primary)] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.45)] ${widthClassName}`}
      >
        <div {...scrollProps} className={`min-h-0 flex-1 p-5 sm:p-6 ${SCROLL_FADE_CLASSNAME}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id={titleId} className="text-[18px] font-medium">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] text-[var(--color-secondary)] transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-[var(--color-status-error)] hover:bg-[var(--color-status-error)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-status-error)]/40 motion-reduce:hover:translate-y-0"
            >
              <AdminIcon name="close" className="h-4 w-4" />
            </button>
          </div>
          {children}
        </div>

        {footer && (
          <div className="flex items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] px-5 py-4 sm:px-6">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
