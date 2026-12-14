"use client";

import { useState } from "react";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import type {
  PortfolioTabId,
  ShowcasePortfolioDto,
} from "@/types/user/landing";
import { ActiveProjectTierCard } from "./ActiveProjectTierCard";

interface PortfolioPreviewCardProps {
  portfolio: ShowcasePortfolioDto;
  t: LandingTranslations["showcase"];
}

const PORTFOLIO_TAB_IDS: PortfolioTabId[] = [
  "my-projects",
  "saved-wishlist",
  "transactions-log",
  "settings",
];

/**
 * Interactive student portfolio preview frame using Design System category colors
 * and full EN/TH translations.
 */
export function PortfolioPreviewCard({
  portfolio,
  t,
}: PortfolioPreviewCardProps) {
  const [activeTab, setActiveTab] = useState<PortfolioTabId>("my-projects");
  const categoryColor = getCategoryColor(portfolio.disciplineId);

  const topLeft = portfolio.gallery.find((item) => item.slot === "top-left");
  const bottomLeft = portfolio.gallery.find(
    (item) => item.slot === "bottom-left"
  );
  const topRight = portfolio.gallery.find((item) => item.slot === "top-right");
  const bottomRight = portfolio.gallery.find(
    (item) => item.slot === "bottom-right"
  );

  return (
    <div className="w-full rounded-[22px] bg-[var(--color-border-subtle)] p-2.5 sm:p-[12px] shadow-[0_14px_40px_-20px_rgba(15,23,42,0.16)]">
      <div className="w-full rounded-[16px] bg-white px-4 sm:px-[26px] pt-[17px] pb-[24px]">
        {/* Window top label + category pill */}
        <div className="flex items-center justify-between gap-2">
          <p className="text-[14px] sm:text-[15px] font-normal text-[var(--color-text-muted)]">
            {t.profilePrefix} : {portfolio.profileHeaderName}
          </p>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white"
            style={{ backgroundColor: categoryColor }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
            {t.disciplines[portfolio.disciplineId]}
          </span>
        </div>

        {/* Banner + Overlapping Avatar */}
        <div className="relative mt-[10px]">
          <div className="relative flex items-center justify-end h-[112px] sm:h-[133px] w-full rounded-[20px] sm:rounded-[30px] bg-black overflow-hidden px-5 sm:px-[44px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[20px] transition-all duration-500"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${categoryColor}B3 50.84%, transparent 101.67%)`,
              }}
            />
            <span className="relative z-10 text-[20px] sm:text-[36px] font-semibold text-white tracking-[-0.01em] text-right">
              {t.roleBanner}
            </span>
          </div>

          {/* Overlapping profile avatar */}
          <div className="absolute left-4 sm:left-[64px] -bottom-[38px] h-[84px] w-[84px] sm:h-[107px] sm:w-[107px] rounded-full overflow-hidden ring-4 ring-white bg-neutral-100 shadow-md">
            <img
              src={portfolio.avatarUrl}
              alt={portfolio.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Creator Info + Stats Card */}
        <div className="mt-[48px] sm:mt-[36px] grid grid-cols-1 xl:grid-cols-12 items-start gap-5 pl-1 sm:pl-[64px]">
          {/* Metadata fields */}
          <div className="xl:col-span-6 space-y-[8px] pt-[8px] text-[14px] sm:text-[15px] text-[var(--color-secondary)]">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <p>
                <span className="font-medium">{t.nameLabel} : </span>
                <span className="font-normal">{portfolio.name}</span>
              </p>
              <p>
                <span className="font-medium">{t.facultyLabel} : </span>
                <span className="font-normal">{portfolio.faculty}</span>
              </p>
            </div>
            <p>
              <span className="font-medium">{t.majorLabel} : </span>
              <span className="font-normal">{portfolio.major}</span>
            </p>
            <p>
              <span className="font-medium">{t.cityLabel} : </span>
              <span className="font-normal">{portfolio.city}</span>
            </p>
          </div>

          {/* Stats box */}
          <div className="xl:col-span-6 xl:justify-self-end w-full xl:max-w-[370px] rounded-[20px] border border-[var(--color-border-subtle)] px-4 sm:px-6 py-[18px] sm:py-[22px]">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[18px] sm:text-[20px] font-medium text-[var(--color-action)] leading-tight tabular-nums">
                  {portfolio.stats.totalFundingDisplay}
                </p>
                <p className="mt-[4px] text-[11px] sm:text-[12px] font-normal text-[var(--color-text-muted)]">
                  {t.totalFunding}
                </p>
              </div>
              <div>
                <p className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)] leading-tight tabular-nums">
                  {portfolio.stats.allProjectsCount}
                </p>
                <p className="mt-[4px] text-[11px] sm:text-[12px] font-normal text-[var(--color-text-muted)]">
                  {t.allProjects}
                </p>
              </div>
              <div>
                <p className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)] leading-tight tabular-nums">
                  {portfolio.stats.totalLikesCount}
                </p>
                <p className="mt-[4px] text-[11px] sm:text-[12px] font-normal text-[var(--color-text-muted)]">
                  {t.totalLikes}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="mt-[22px]">
          <div
            role="tablist"
            aria-label="Creator portfolio sections"
            className="flex items-center gap-5 sm:gap-[48px] overflow-x-auto px-1"
          >
            {PORTFOLIO_TAB_IDS.map((tabId) => {
              const isSelected = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tabId)}
                  className={`relative pb-[10px] text-[14px] sm:text-[15px] whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? "font-medium text-[var(--color-secondary)]"
                      : "font-normal text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                  }`}
                >
                  {t.tabs[tabId]}
                  {isSelected && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-colors"
                      style={{ backgroundColor: categoryColor }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <img
            src="/assets/landing/line-divider-lg.svg"
            alt=""
            className="w-full h-auto block"
          />
        </div>

        {/* Tab Content */}
        {activeTab === "my-projects" ? (
          <div className="mt-[14px] grid grid-cols-1 lg:grid-cols-12 gap-[14px]">
            {/* Portfolio Bento Gallery (left 7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-[9px]">
              <div className="col-span-7 flex flex-col gap-[8px]">
                {topLeft && (
                  <div className="h-[148px] sm:h-[172px] w-full overflow-hidden rounded-[15px] group">
                    <img
                      src={topLeft.imageUrl}
                      alt={topLeft.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                {bottomLeft && (
                  <div className="h-[88px] sm:h-[96px] w-full overflow-hidden rounded-[15px] group">
                    <img
                      src={bottomLeft.imageUrl}
                      alt={bottomLeft.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>

              <div className="col-span-5 flex flex-col gap-[8px]">
                {topRight && (
                  <div className="h-[94px] sm:h-[102px] w-full overflow-hidden rounded-[15px] group">
                    <img
                      src={topRight.imageUrl}
                      alt={topRight.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                {bottomRight && (
                  <div className="h-[142px] sm:h-[166px] w-full overflow-hidden rounded-[15px] group">
                    <img
                      src={bottomRight.imageUrl}
                      alt={bottomRight.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Active Projects & Tiers (right 5 cols) */}
            <div className="lg:col-span-5 flex flex-col">
              <h3 className="text-[15px] font-medium text-[var(--color-secondary)]">
                {t.activeProjectsTitle}
              </h3>
              <div className="mt-[10px] flex flex-col gap-[10px]">
                {portfolio.activeProjects.map((project) => (
                  <ActiveProjectTierCard
                    key={project.id}
                    project={project}
                    fundingLabel={t.fundingLabel}
                    goalLabel={t.goalLabel}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-[14px] flex flex-col items-center justify-center min-h-[240px] sm:min-h-[276px] rounded-[15px] border border-dashed border-[var(--color-border-subtle)] bg-neutral-50/60 px-6 text-center">
            <p className="text-[15px] font-medium text-[var(--color-secondary)]">
              {t.tabs[activeTab]}
            </p>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)] max-w-[360px]">
              {t.emptyTabHint}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
