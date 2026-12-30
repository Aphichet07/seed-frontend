"use client";

import { useState } from "react";
import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import type {
  MilestoneStatus,
  ShowcasePortfolioDto,
} from "@/types/user/landing";

interface PortfolioPreviewCardProps {
  portfolio: ShowcasePortfolioDto;
  t: LandingTranslations["showcase"];
}

const QUICK_TIERS = [20, 50, 100] as const;

function MilestoneBadge({
  status,
  label,
}: {
  status: MilestoneStatus;
  label: string;
}) {
  if (status === "done") {
    return (
      <span className="inline-flex items-center rounded-full bg-[var(--color-status-success)]/12 px-3 py-1 text-[12px] font-medium text-[#008a00] whitespace-nowrap">
        {label}
      </span>
    );
  }
  if (status === "in-progress") {
    return (
      <span className="inline-flex items-center rounded-full bg-[var(--color-status-pending)]/16 px-3 py-1 text-[12px] font-medium text-[#b86b00] whitespace-nowrap">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-black/[0.06] px-3 py-1 text-[12px] font-medium text-[var(--color-text-muted)] whitespace-nowrap">
      {label}
    </span>
  );
}

function MilestoneNodeIcon({ status }: { status: MilestoneStatus }) {
  if (status === "done") {
    return (
      <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-status-success)] text-white shadow-xs">
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
    );
  }
  if (status === "in-progress") {
    return (
      <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-status-pending)] bg-white">
        <span className="h-2 w-2 rounded-full bg-[var(--color-status-pending)] animate-pulse" />
      </span>
    );
  }
  return (
    <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-border-subtle)] bg-white" />
  );
}

/**
 * Proof-First Verified Creator & Milestone Showcase Card.
 * Structured as a 2-card layout (Creator Verification left + Project Funding & Milestones right)
 * using SEEDS Design System tokens (Primary #FFFFFF, Secondary #000000, Action #1D6CE2, Status & Category colors).
 */
export function PortfolioPreviewCard({
  portfolio,
  t,
}: PortfolioPreviewCardProps) {
  const [selectedTier, setSelectedTier] = useState<number | "custom">(20);
  const [customAmount, setCustomAmount] = useState("200");

  const categoryColor = getCategoryColor(portfolio.disciplineId);
  const project = portfolio.activeProjects[0];

  if (!project) return null;

  const clampedPercent = Math.max(0, Math.min(100, project.fundingPercentage));
  const finalAmount =
    selectedTier === "custom"
      ? Math.max(20, Number(customAmount) || 20)
      : selectedTier;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT CARD: Verified Creator Profile & Checklist */}
      <div className="lg:col-span-4 rounded-[24px] border border-[var(--color-border-subtle)]/90 bg-white p-5 sm:p-6 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.14)]">
        {/* Avatar + Creator Identity */}
        <div className="flex items-center gap-4">
          <div
            className="relative h-[64px] w-[64px] shrink-0 rounded-full overflow-hidden ring-2 ring-offset-2 bg-neutral-100"
            style={
              {
                "--tw-ring-color": categoryColor,
              } as React.CSSProperties
            }
          >
            <img
              src={portfolio.avatarUrl}
              alt={portfolio.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <h3 className="text-[19px] font-medium text-[var(--color-secondary)] leading-tight truncate">
              {portfolio.name}
            </h3>
            <p className="mt-1 text-[13px] text-[var(--color-text-muted)] leading-snug">
              {portfolio.major}
            </p>
            <p className="text-[12px] text-[var(--color-text-muted)] leading-snug">
              {portfolio.faculty} · {portfolio.city}
            </p>
          </div>
        </div>

        {/* Verification Checklist */}
        <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle)]/70">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
            {t.verificationHeading}
          </p>

          <ul className="mt-3 space-y-2.5">
            {portfolio.verifications.map((item) => (
              <li key={item.id} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-status-success)]/12 text-[#008a00]">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[var(--color-secondary)] leading-tight">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)] leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Creator Summary Stats */}
        <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle)]/70 grid grid-cols-3 gap-3">
          <div>
            <p className="text-[19px] font-semibold text-[var(--color-secondary)] leading-tight tabular-nums">
              {portfolio.stats.totalFundingDisplay}
            </p>
            <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
              {t.totalFunding}
            </p>
          </div>
          <div>
            <p className="text-[19px] font-semibold text-[var(--color-secondary)] leading-tight tabular-nums">
              {portfolio.stats.allProjectsCount}
            </p>
            <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
              {t.allProjects}
            </p>
          </div>
          <div>
            <p className="text-[19px] font-semibold text-[var(--color-secondary)] leading-tight tabular-nums">
              {portfolio.stats.totalLikesCount}
            </p>
            <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
              {t.totalLikes}
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT CARD: Active Project Funding, Milestone Timeline & PromptPay Micro-Funding */}
      <div className="lg:col-span-8 rounded-[24px] border border-[var(--color-border-subtle)]/90 bg-white p-5 sm:p-6 shadow-[0_14px_38px_-22px_rgba(15,23,42,0.14)]">
        {/* Status + Category Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-status-success)]/12 px-3.5 py-1 text-[12px] font-medium text-[#008a00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-success)]" />
            {t.openForFunding}
          </span>

          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium text-white"
            style={{ backgroundColor: categoryColor }}
          >
            {t.disciplines[portfolio.disciplineId]}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="mt-3 text-[20px] sm:text-[23px] font-medium leading-[1.22] text-[var(--color-secondary)]">
          {project.title}
        </h3>

        {/* Funding Progress Amount */}
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[var(--color-secondary)] leading-none tabular-nums">
            ฿{project.currentFundingThb.toLocaleString()}
          </span>
          <span className="text-[14px] sm:text-[15px] text-[var(--color-text-muted)] tabular-nums">
            {t.raisedOf} ฿{project.goalFundingThb.toLocaleString()}
            {t.goalWord ? ` ${t.goalWord}` : ""} ·{" "}
            <strong className="font-medium" style={{ color: categoryColor }}>
              {clampedPercent}%
            </strong>
          </span>
        </div>

        {/* Milestone-Marked Progress Bar */}
        <div className="mt-4">
          <div className="relative h-[10px] w-full rounded-full bg-[#eceef2] overflow-visible">
            {/* Filled Progress Bar in active Category color */}
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${clampedPercent}%`,
                backgroundColor: categoryColor,
              }}
            />

            {/* Milestone Threshold Ticks */}
            {project.milestones.map((ms) => {
              const leftPct = Math.min(
                100,
                Math.max(0, (ms.targetThb / project.goalFundingThb) * 100)
              );
              const isEnd = leftPct >= 98;
              return (
                <div
                  key={ms.id}
                  style={{ left: `${leftPct}%` }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                >
                  {!isEnd && (
                    <span className="block h-[16px] w-[2px] rounded-full bg-[var(--color-secondary)]/70" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Milestone Amount Labels under Bar */}
          <div className="relative mt-2.5 h-5 text-[11px] sm:text-[12px] text-[var(--color-text-muted)] tabular-nums">
            {project.milestones.map((ms) => {
              const leftPct = Math.min(
                100,
                Math.max(0, (ms.targetThb / project.goalFundingThb) * 100)
              );
              const alignClass =
                leftPct >= 95
                  ? "-translate-x-full"
                  : leftPct <= 5
                    ? "translate-x-0"
                    : "-translate-x-1/2";
              return (
                <span
                  key={`label-${ms.id}`}
                  style={{ left: `${leftPct}%` }}
                  className={`absolute top-0 ${alignClass} whitespace-nowrap`}
                >
                  ฿{ms.targetThb.toLocaleString()}
                </span>
              );
            })}
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
            {t.milestonesHeading}
          </p>

          <div className="relative mt-3 space-y-3.5">
            {/* Vertical connector line */}
            <span
              aria-hidden="true"
              className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-[var(--color-border-subtle)]/80"
            />

            {project.milestones.map((ms) => (
              <div
                key={ms.id}
                className="relative flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <MilestoneNodeIcon status={ms.status} />
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[var(--color-secondary)] leading-snug">
                      {ms.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)] leading-snug">
                      {ms.subtitle}
                    </p>
                  </div>
                </div>

                <MilestoneBadge
                  status={ms.status}
                  label={t.milestoneStatus[ms.status]}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Micro-Funding Bar (฿20 / ฿50 / ฿100 / Custom + Back with PromptPay QR) */}
        <div className="mt-5 pt-4 border-t border-[var(--color-border-subtle)]/70">
          <div className="flex flex-col xl:flex-row xl:items-center gap-3">
            {/* Tier Buttons: 4-col equal grid on mobile/tablet/lg, compact row on xl+ */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:flex xl:items-center gap-2 shrink-0">
              {QUICK_TIERS.map((amount) => {
                const isSelected = selectedTier === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedTier(amount)}
                    className={`h-[44px] xl:min-w-[66px] px-3 sm:px-4 rounded-[12px] text-[14px] font-medium transition-all cursor-pointer tabular-nums ${
                      isSelected
                        ? "border-2 border-[var(--color-secondary)] bg-[var(--color-secondary)]/[0.04] text-[var(--color-secondary)]"
                        : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-secondary)] hover:border-black/40"
                    }`}
                  >
                    ฿{amount}
                  </button>
                );
              })}

              {selectedTier === "custom" ? (
                <div
                  className="flex items-center h-[44px] w-full xl:w-[108px] rounded-[12px] border-2 bg-white px-3"
                  style={{ borderColor: categoryColor }}
                >
                  <span className="text-[14px] font-medium text-[var(--color-text-muted)] mr-1">
                    ฿
                  </span>
                  <input
                    type="number"
                    min={20}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder={t.customPlaceholder}
                    aria-label={t.customTier}
                    className="w-full min-w-0 text-[14px] font-medium text-[var(--color-secondary)] focus:outline-none tabular-nums"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedTier("custom")}
                  className="h-[44px] px-3 sm:px-4 rounded-[12px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-normal text-[var(--color-text-muted)] hover:border-black/40 hover:text-[var(--color-secondary)] transition-all cursor-pointer truncate"
                >
                  {t.customTier}
                </button>
              )}
            </div>

            {/* Primary PromptPay CTA Button in active Category color */}
            <Link
              href={`/login?redirect=/projects/${project.slug}&amount=${finalAmount}`}
              className="btn-shimmer w-full xl:flex-1 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[12px] text-[14px] sm:text-[15px] font-medium text-white text-center hover:brightness-95 hover:-translate-y-0.5 transition-all"
              style={{
                backgroundColor: categoryColor,
                boxShadow: `0 10px 24px -10px ${categoryColor}99`,
              }}
            >
              {t.backWithPromptPay}
            </Link>
          </div>

          <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">
            {t.instantQrCaption}
          </p>
        </div>
      </div>
    </div>
  );
}
