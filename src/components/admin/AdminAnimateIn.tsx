"use client";

import { useRef } from "react";
import { useEnterAnimation } from "./use-enter-animation";

/**
 * Same entrance as the landing hero (`.animate-fade-in-slide` → `fadeInSlide`
 * in globals.css): 450ms, from 12px lower at 99% scale and transparent,
 * easing cubic-bezier(0.22, 1, 0.36, 1). Re-created here with the Web
 * Animations API instead of reusing the global class.
 */
const FADE_IN_SLIDE: Keyframe[] = [
  { opacity: 0, transform: "translateY(12px) scale(0.99)" },
  { opacity: 1, transform: "translateY(0) scale(1)" },
];
const FADE_IN_SLIDE_TIMING: KeyframeAnimationOptions = {
  duration: 450,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  fill: "both",
};

/**
 * Wraps server-rendered content in a div that slides up once when the page
 * appears (or is refreshed). Only this wrapper runs in the browser.
 */
export function AdminAnimateIn({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // A null key never changes, so the entrance plays once per mount (i.e. page load).
  useEnterAnimation(ref, null, FADE_IN_SLIDE, FADE_IN_SLIDE_TIMING);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
