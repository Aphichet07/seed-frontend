"use client";

import { useEffect, useState } from "react";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import { DESIGN_TOKENS, getCategoryColor } from "@/styles/design-tokens";
import type {
  CreatorDisciplineId,
  HeroPreviewCreatorDto,
} from "@/types/user/landing";

interface HeroPreviewCardProps {
  creator: HeroPreviewCreatorDto;
  floatingVerified: string;
  floatingMicroFundTitle: string;
  floatingMicroFundSub: string;
  showcaseTabs: LandingTranslations["showcase"]["tabs"];
}

interface FeaturedStartupDeal {
  id: string;
  categoryId: CreatorDisciplineId;
  categoryLabel: string;
  title: string;
  creatorName: string;
  creatorMeta: string;
  avatarUrl: string;
  coverUrl: string;
  raisedThb: number;
  goalThb: number;
  percent: number;
  backersCount: number;
  evidenceTag: string;
  liveActivity: string;
}

const FEATURED_DEALS: FeaturedStartupDeal[] = [
  {
    id: "deal-1",
    categoryId: "science-tech",
    categoryLabel: "Science / Tech",
    title: "Siam Kingdom Historical Board Game",
    creatorName: "Yosapart Raúl",
    creatorMeta: "KMUTT · Applied Computer Science",
    avatarUrl: "/assets/landing/avatar-yosapart.jpg",
    coverUrl: "/assets/landing/portfolio-boardgame.png",
    raisedThb: 1800,
    goalThb: 3000,
    percent: 60,
    backersCount: 42,
    evidenceTag: "Prototype + GitHub",
    liveActivity: "Alumni backed ฿100 · 2m ago",
  },
  {
    id: "deal-2",
    categoryId: "game-development",
    categoryLabel: "Game Development",
    title: "Lanternfall: Dynamic Lighting Indie Demo",
    creatorName: "Tae Mongkol",
    creatorMeta: "KMUTT · Game Design & Media",
    avatarUrl: "/assets/landing/avatar-tae.jpg",
    coverUrl: "/assets/landing/portfolio-character.png",
    raisedThb: 3400,
    goalThb: 5000,
    percent: 68,
    backersCount: 79,
    evidenceTag: "Playable Build v0.4",
    liveActivity: "Mentor backed ฿50 · 5m ago",
  },
  {
    id: "deal-3",
    categoryId: "art-design",
    categoryLabel: "Art / Design",
    title: "Bangkok Street Typography Zine Vol. 1",
    creatorName: "Nicha Siriporn",
    creatorMeta: "KMUTT · Visual Communication",
    avatarUrl: "/assets/landing/avatar-nicha.jpg",
    coverUrl: "/assets/landing/portfolio-wave.png",
    raisedThb: 3000,
    goalThb: 4000,
    percent: 75,
    backersCount: 64,
    evidenceTag: "Riso Print Proof",
    liveActivity: "Supporter backed ฿20 · just now",
  },
];

/**
 * Redesigned Live Investor Deal-Flow Preview Card for the Hero section.
 * Auto-cycles through verified student startup deals with smooth motion,
 * real cover previews, animated funding bars, and live backer activity.
 */
export function HeroPreviewCard({
  floatingVerified,
  floatingMicroFundTitle,
  floatingMicroFundSub,
}: HeroPreviewCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_DEALS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const deal = FEATURED_DEALS[activeIndex];
  const categoryColor = getCategoryColor(deal.categoryId);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex items-center justify-center w-full max-w-[560px] mx-auto lg:mx-0 py-4 sm:py-6 lg:py-3"
    >
      {/* Dynamic Soft Ambient Glow Backdrop matching active Category Color */}
      <div
        aria-hidden="true"
        className="w-[92%] max-w-[500px] h-[420px] sm:h-[470px] lg:h-[clamp(420px,56svh,520px)] rounded-[30px] -rotate-3 transition-all duration-700"
        style={{
          backgroundImage: `linear-gradient(135deg, ${DESIGN_TOKENS.colors.action}22 0%, ${categoryColor}28 52%, rgba(255,255,255,0.9) 100%)`,
        }}
      />

      {/* Floating Top-Right Verified Trust Pill */}
      {/* <div className="hidden sm:flex items-center gap-2 absolute top-2 right-0 sm:right-2 z-20 glass-pill rounded-full px-4 py-2 animate-float">
        <img
          src="/assets/landing/icon-verify-filled.svg"
          alt=""
          width={16}
          height={16}
          className="block w-[16px] h-[16px]"
        />
        <span className="text-[12px] font-semibold text-[var(--color-secondary)]">
          {floatingVerified}
        </span>
      </div> */}

      {/* Floating Bottom-Left Micro-Funding Pill */}
      {/* <div className="hidden sm:flex items-center gap-2.5 absolute bottom-2 left-0 sm:-left-2 z-20 glass-pill rounded-2xl px-4 py-2.5 animate-float-delayed">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-action)]/12 text-[var(--color-action)] text-[13px] font-bold">
          ฿
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[var(--color-secondary)] leading-tight">
            {floatingMicroFundTitle}
          </p>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-tight">
            {floatingMicroFundSub}
          </p>
        </div>
      </div> */}

      {/* Main Live Investor Deal Card */}
      <div className="absolute inset-x-2 sm:inset-x-auto sm:w-full sm:max-w-[468px] rounded-[24px] bg-white/95 backdrop-blur-xl p-5 sm:p-6 shadow-[0_22px_60px_-20px_rgba(15,23,42,0.2)] border border-black/[0.06] transition-transform duration-500 hover:-translate-y-1">
        {/* Top Row: Live Status + Carousel Dots */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-status-success)]/12 px-3 py-1 text-[11px] font-medium text-[#008a00]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-status-success)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-status-success)]" />
            </span>
            Live Funding
          </span>

          {/* Interactive Deal Switcher Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured student startups">
            {FEATURED_DEALS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isSelected
                    ? "w-6 bg-[var(--color-action)]"
                    : "w-2 bg-black/15 hover:bg-black/30"
                    }`}
                />
              );
            })}
          </div>
        </div>

        {/* Animated Deal Content */}
        <div key={deal.id} className="mt-4 animate-fade-in-slide">
          {/* Cover Image with Category Pill & Evidence Tag */}
          <div className="relative h-[175px] sm:h-[195px] w-full overflow-hidden rounded-[16px] bg-neutral-100 group">
            <img
              src={deal.coverUrl}
              alt={deal.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

            <span
              className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium text-white shadow-sm"
              style={{ backgroundColor: categoryColor }}
            >
              {deal.categoryLabel}
            </span>

            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-[var(--color-secondary)]">
              <span className="text-[#008a00]">✓</span>
              {deal.evidenceTag}
            </span>
          </div>

          {/* Creator Info + Project Title */}
          <div className="mt-4 flex items-center gap-3">
            <img
              src={deal.avatarUrl}
              alt={deal.creatorName}
              width={40}
              height={40}
              className="h-[40px] w-[40px] rounded-full object-cover shrink-0 ring-2 ring-offset-1"
              style={
                {
                  "--tw-ring-color": categoryColor,
                } as React.CSSProperties
              }
            />
            <div className="min-w-0">
              <p className="text-[15px] sm:text-[16px] font-medium text-[var(--color-secondary)] leading-snug truncate">
                {deal.title}
              </p>
              <p className="text-[12px] text-[var(--color-text-muted)] truncate">
                {deal.creatorName} · {deal.creatorMeta}
              </p>
            </div>
          </div>

          {/* Funding Progress Section */}
          <div className="mt-4 rounded-[14px] bg-[#f8f9fc] border border-black/[0.04] p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="text-[20px] font-semibold text-[var(--color-secondary)] tabular-nums">
                  ฿{deal.raisedThb.toLocaleString()}
                </span>
                <span className="ml-1.5 text-[12px] text-[var(--color-text-muted)] tabular-nums">
                  / ฿{deal.goalThb.toLocaleString()}
                </span>
              </div>
              <span className="text-[13px] font-semibold text-[var(--color-action)] tabular-nums">
                {deal.percent}% funded
              </span>
            </div>

            <div className="mt-2.5 h-[7px] w-full overflow-hidden rounded-full bg-[#e4e7ee]">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${deal.percent}%`,
                  backgroundColor: DESIGN_TOKENS.colors.action,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-[var(--color-text-muted)]">
              <span>
                <strong className="font-medium text-[var(--color-secondary)]">
                  {deal.backersCount}
                </strong>{" "}
                micro-backers
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#008a00] font-medium op-35">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-success)] animate-pulse" />
                {deal.liveActivity}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
