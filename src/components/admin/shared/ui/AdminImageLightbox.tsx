"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AdminIcon } from "../../shell/AdminIcons";
import { useEnterAnimation } from "../hooks/use-enter-animation";

/**
 * Full-screen image viewer: the picture is fitted (never cropped) into the
 * middle of the screen over a dark blurred backdrop, with the admin
 * rounded-square × in the top-right corner. Closes with ×, Escape or a click
 * outside the picture; locks page scroll.
 * Focus goes back to the opener only when it was opened from the keyboard;
 * after a mouse click it is not restored, so the opener's hover-only
 * controls do not stay on screen.
 */
export function AdminImageLightbox({
  src,
  alt,
  closeLabel,
  onClose,
  restoreFocus = true,
}: {
  src: string;
  alt: string;
  restoreFocus?: boolean;
  closeLabel: string;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEnterAnimation(rootRef, src, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
  useEnterAnimation(imageRef, src, [
    { opacity: 0, transform: "scale(0.96)" },
    { opacity: 1, transform: "scale(1)" },
  ]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (restoreFocus) previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose, restoreFocus]);

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--color-secondary)]/80 p-4 backdrop-blur-md sm:p-10"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-primary)]/25 bg-[var(--color-secondary)]/50 text-[var(--color-primary)] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--color-status-error)] hover:bg-[var(--color-status-error)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/60 motion-reduce:hover:translate-y-0 sm:right-6 sm:top-6"
      >
        <AdminIcon name="close" className="h-5 w-5" />
      </button>

      {/* Clicks on the picture itself do not close the viewer. */}
      <div
        ref={imageRef}
        onClick={(event) => event.stopPropagation()}
        className="relative h-full max-h-[calc(100dvh-5rem)] w-full max-w-[1400px]"
      >
        <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
      </div>
    </div>,
    document.body
  );
}
