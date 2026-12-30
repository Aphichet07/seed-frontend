"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { resolvePublicCreator } from "@/mocks/user/public-creators.mock";
import type { SupportedLocale } from "@/types/shared";

interface CreatorHoverCardProps {
  creatorName: string;
  locale: SupportedLocale;
  /** Positioning relative to trigger: "bottom-start" for main header, "left" for right sidebar */
  placement?: "bottom-start" | "left";
  /** Optional originating project slug so `/profile/[username]` shows "← Back to Project" */
  fromProjectSlug?: string;
  children: React.ReactNode;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return { r: 29, g: 108, b: 226 };
  const intVal = parseInt(match[1], 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

/**
 * Portal-rendered floating mini-profile preview popover when hovering a creator's name
 * on Project Detail or Team Sidebar (`z-[90]` on `document.body` so nothing can bleed through).
 */
export function CreatorHoverCard({
  creatorName,
  locale,
  placement = "bottom-start",
  fromProjectSlug,
  children,
}: CreatorHoverCardProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null
  );
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isTh = locale === "TH";

  const creator = useMemo(
    () => resolvePublicCreator(creatorName),
    [creatorName]
  );

  const computePosition = () => {
    if (!triggerRef.current || typeof window === "undefined") return;
    const rect = triggerRef.current.getBoundingClientRect();
    const cardWidth = 312;
    const cardHeight = 236;
    const margin = 12;

    if (placement === "left") {
      let left = rect.left - cardWidth - margin;
      if (left < margin) {
        left = Math.min(
          window.innerWidth - cardWidth - margin,
          rect.right + margin
        );
      }
      let top = rect.top + rect.height / 2 - cardHeight / 2;
      top = Math.max(
        margin,
        Math.min(window.innerHeight - cardHeight - margin, top)
      );
      setCoords({ top, left });
    } else {
      let left = rect.left;
      if (left + cardWidth > window.innerWidth - margin) {
        left = window.innerWidth - cardWidth - margin;
      }
      left = Math.max(margin, left);

      let top = rect.bottom + 8;
      if (top + cardHeight > window.innerHeight - margin) {
        top = Math.max(margin, rect.top - cardHeight - 8);
      }
      setCoords({ top, left });
    }
  };

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    computePosition();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 70);
  };

  useEffect(() => {
    if (!open) return;
    const handleScroll = () => setOpen(false);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  if (!creator) {
    return <>{children}</>;
  }

  const { r, g, b } = hexToRgb(creator.bannerColor);
  const rgba = (alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha})`;

  return (
    <div
      ref={triggerRef}
      className="relative inline-block max-w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      {open &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ top: coords.top, left: coords.left }}
            className="hidden sm:block fixed z-[90] w-[312px] rounded-[18px] border border-[var(--color-border-subtle)] bg-white shadow-[0_22px_52px_-14px_rgba(15,23,42,0.3)] overflow-hidden transition-opacity duration-100 text-left"
          >
            {/* Animated Motion Banner matching user's theme color */}
            <div className="relative h-[76px] w-full bg-[#06080f] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-profile-banner-wave"
                style={{
                  backgroundImage: `linear-gradient(110deg, #000000 0%, ${rgba(0.35)} 25%, ${rgba(0.92)} 52%, ${rgba(0.38)} 78%, #000000 100%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 left-[18%] h-[110px] w-[190px] rounded-full blur-[28px] animate-profile-aurora-a"
                style={{
                  background: `radial-gradient(circle, ${rgba(0.85)} 0%, rgba(0,0,0,0) 75%)`,
                }}
              />
            </div>

            <div className="px-4 pb-4">
              {/* Overlapping Portrait Avatar + Symmetrically Aligned Name */}
              <div className="flex items-start gap-3">
                <img
                  src={creator.avatarUrl}
                  alt={creator.displayName}
                  className="relative z-10 -mt-7 h-[58px] w-[58px] shrink-0 rounded-full border-[3px] border-white object-cover shadow-md bg-neutral-100"
                />
                <div className="min-w-0 pt-2">
                  <Link
                    href={
                      fromProjectSlug
                        ? `/profile/${creator.handle}?from=${encodeURIComponent(`/projects/${fromProjectSlug}`)}`
                        : `/profile/${creator.handle}`
                    }
                    className="block text-[15px] font-semibold text-[var(--color-secondary)] hover:text-[var(--color-action)] hover:underline truncate leading-tight"
                  >
                    {creator.displayName}
                  </Link>
                  <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)] truncate">
                    {creator.faculty} · {creator.university}
                  </p>
                </div>
              </div>

              {/* Description / Bio */}
              <p className="mt-3 text-[12px] text-black/70 leading-relaxed line-clamp-2">
                {creator.bio}
              </p>

              {/* 3-Column Stats: Total Funding | All Projects | Total Likes */}
              <div className="mt-3 pt-2.5 border-t border-[var(--color-border-subtle)]/70 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[15px] font-semibold text-[var(--color-action)] tabular-nums leading-tight">
                    {creator.totalFundingDisplay}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--color-text-muted)]">
                    {isTh ? "ทุนสะสม" : "Total Funding"}
                  </p>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--color-secondary)] tabular-nums leading-tight">
                    {creator.allProjectsCount}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--color-text-muted)]">
                    {isTh ? "โปรเจกต์" : "All Projects"}
                  </p>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--color-secondary)] tabular-nums leading-tight">
                    {creator.totalLikesCount}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-[var(--color-text-muted)]">
                    {isTh ? "ยอดถูกใจ" : "Total Likes"}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
