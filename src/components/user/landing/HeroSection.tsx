import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { HeroPreviewCreatorDto } from "@/types/user/landing";
import { HeroPreviewCard } from "./HeroPreviewCard";

interface HeroSectionProps {
  creator: HeroPreviewCreatorDto;
  t: LandingTranslations["hero"];
  showcaseTabs: LandingTranslations["showcase"]["tabs"];
}

export function HeroSection({ creator, t, showcaseTabs }: HeroSectionProps) {
  return (
    <section className="relative w-full lg:snap-start lg:snap-always scroll-mt-[88px] lg:min-h-[calc(100svh-88px)] flex flex-col justify-between px-4 sm:px-8 lg:px-12 xl:px-20 pt-3 sm:pt-5 lg:pt-3 pb-4 lg:pb-5">
      {/* Subtle animated ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-0 h-[420px] w-[420px] rounded-full bg-[var(--color-action)]/[0.07] blur-3xl animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-[280px] w-[280px] rounded-full bg-[#ec4899]/[0.04] blur-3xl animate-pulse-soft"
      />

      <div className="relative my-auto mx-auto w-full max-w-[1215px] grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
        {/* Left content column */}
        <div className="lg:col-span-6 max-w-[520px] animate-fade-in-slide">
          {/* Verified platform pill */}
          {/* <div className="inline-flex items-center gap-[8px] rounded-[30px] bg-[#d9d9d9]/25 border border-black/[0.05] px-[14px] py-[6px]">
            <img
              src="/assets/landing/icon-verify-filled.svg"
              alt=""
              width={18}
              height={18}
              className="block w-[18px] h-[18px] shrink-0"
            />
            <span className="text-[12px] sm:text-[14px] font-normal text-[var(--color-text-muted)]">
              {t.verifiedBadge}
            </span>
          </div> */}

          {/* Headline */}
          <h1 className="mt-[8px] text-[36px] sm:text-[48px] font-medium leading-[1.14] tracking-[-0.02em] text-[var(--color-secondary)]">
            {t.headlineLine1}{" "}
            <span className="block bg-gradient-to-r from-[#1D6CE2] via-[#4F46E5] to-[#1D6CE2] bg-clip-text text-transparent animate-gradient-text">
              {t.headlineAccent}
            </span>
            <span>{t.headlineLine3}</span>
          </h1>

          {/* Concise, investor-focused subheadline */}
          <p className="mt-[16px] max-w-[475px] text-[17px] sm:text-[19px] font-normal leading-[1.5] text-black/65">
            {t.subtitleLead}
            <strong className="font-medium text-[var(--color-secondary)]">
              {t.subtitleHighlight}
            </strong>
            {t.subtitleMiddle}
            <strong className="font-medium text-[var(--color-action)]">
              {t.subtitleAmount}
            </strong>
          </p>

          {/* CTA Buttons */}
          <div className="mt-[26px] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <Link
              href="/explore"
              className="btn-shimmer group inline-flex items-center justify-center gap-[12px] h-[48px] px-[28px] rounded-[40px] bg-[var(--color-action)] text-[16px] font-medium text-white shadow-[0_12px_26px_-8px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] hover:-translate-y-0.5 transition-all"
            >
              <span>{t.ctaPrimary}</span>
              <span className="inline-flex items-center justify-center w-[16px] h-[16px] -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
                <img
                  src="/assets/landing/icon-arrow-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="block w-[16px] h-[16px]"
                />
              </span>
            </Link>

            <a
              href="#features"
              className="inline-flex items-center justify-center h-[48px] sm:min-w-[192px] px-[24px] rounded-[40px] border border-[var(--color-border-subtle)] bg-white text-[16px] font-medium text-[var(--color-text-muted)] hover:border-black/40 hover:text-[var(--color-secondary)] hover:-translate-y-0.5 transition-all"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Right visual card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <HeroPreviewCard
            creator={creator}
            floatingVerified={t.floatingVerified}
            floatingMicroFundTitle={t.floatingMicroFundTitle}
            floatingMicroFundSub={t.floatingMicroFundSub}
            showcaseTabs={showcaseTabs}
          />
        </div>
      </div>

      {/* Centered Minimalist Scroll Down Cue */}
      <div className="mt-4 sm:mt-5 lg:mt-3 flex justify-center">
        <a
          href="#impact"
          aria-label="Scroll down to impact section"
          className="group inline-flex flex-col items-center gap-1 text-[#8c929c] hover:text-[var(--color-action)] transition-colors"
        >
          <span className="text-[14px] font-medium tracking-[0.01em]">
            {t.scrollDown}
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-scroll-chevron"
            aria-hidden="true"
          >
            <path d="m7 6 5 5 5-5" />
            <path d="m7 13 5 5 5-5" />
          </svg>
        </a>
      </div>
    </section>
  );
}
