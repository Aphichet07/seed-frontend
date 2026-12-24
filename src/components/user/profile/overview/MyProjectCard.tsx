"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";

interface MyProjectCardProps {
  project: CreatedProjectDto;
  locale: SupportedLocale;
  onRequestDelete: (project: CreatedProjectDto) => void;
}

/**
 * Compact clickable project card displayed inside Profile -> My Projects.
 * Clicking anywhere on the card navigates to the project detail & progress feed;
 * bottom action buttons handle Post Update, Edit, and Delete independently.
 */
export function MyProjectCard({
  project: proj,
  locale,
  onRequestDelete,
}: MyProjectCardProps) {
  const router = useRouter();
  const cover = proj.media.find((m) => m.isCover) ?? proj.media[0];
  const catColor = getCategoryColor(proj.category);
  const categoryLabel =
    proj.category === "science-tech"
      ? locale === "TH"
        ? "วิทยาศาสตร์ / เทคโนโลยี"
        : "Science / Tech"
      : proj.category === "art-design"
        ? locale === "TH"
          ? "ศิลปะ / การออกแบบ"
          : "Art / Design"
        : proj.category === "film-animation"
          ? locale === "TH"
            ? "ภาพยนตร์ / แอนิเมชัน"
            : "Film & Animation"
          : locale === "TH"
            ? "การพัฒนาเกม"
            : "Game Development";

  const hasFunding =
    proj.isFundingEnabled ?? Boolean(proj.fundingGoalThb && proj.fundingGoalThb > 0);
  const goalThb = proj.fundingGoalThb ?? 0;
  const raisedThb = 0;
  const pct =
    hasFunding && goalThb > 0
      ? Math.min(100, Math.round((raisedThb / goalThb) * 100))
      : 0;
  const isPendingApproval = proj.status === "pending_approval";

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={() => router.push(`/projects/${proj.slug}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(`/projects/${proj.slug}`);
        }
      }}
      className="group flex flex-col sm:flex-row sm:h-[196px] rounded-[18px] border border-[var(--color-border-subtle)] bg-white overflow-hidden hover:border-black/30 hover:shadow-[0_10px_28px_-16px_rgba(15,23,42,0.18)] transition-all cursor-pointer"
    >
      {/* Left Compact Cover Thumbnail */}
      <div className="sm:w-[190px] h-[150px] sm:h-full shrink-0 bg-[#f1f2f4] relative overflow-hidden">
        {cover ? (
          <img
            src={cover.dataUrl}
            alt={proj.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-[12px] text-[var(--color-text-muted)]">
            SEEDS Project
          </div>
        )}
        <span
          className="absolute top-2.5 left-2.5 rounded-[6px] px-2 py-0.5 text-[10.5px] font-medium text-white shadow-xs"
          style={{ backgroundColor: catColor }}
        >
          {categoryLabel}
        </span>
      </div>

      {/* Right Info + Funding Bar + Management Actions */}
      <div className="flex-1 min-w-0 p-3.5 sm:px-4 sm:py-3.5 flex flex-col justify-between gap-2">
        <div className="min-w-0">
          {/* Top Row: Funding Status Capsule + Likes & Comments */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium shrink-0 ${
                isPendingApproval
                  ? "bg-[var(--color-status-pending)]/15 text-[#9a5800]"
                  : "bg-[var(--color-status-success)]/12 text-[#008a00]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                  isPendingApproval
                    ? "bg-[var(--color-status-pending)]"
                    : "bg-[var(--color-status-success)]"
                }`}
              />
              <span>
                {isPendingApproval
                  ? locale === "TH"
                    ? "รอแอดมินอนุมัติ"
                    : "Pending Admin Approval"
                  : locale === "TH"
                    ? "เปิดรับการสนับสนุน"
                    : "Open for Funding"}
              </span>
            </span>

            <div className="flex items-center gap-2.5 text-[11.5px] text-[var(--color-text-muted)] tabular-nums shrink-0">
              <span
                className="inline-flex items-center gap-1"
                title={locale === "TH" ? "ถูกใจ" : "Likes"}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
                <span>{proj.likesCount ?? 0}</span>
              </span>
              <span
                className="inline-flex items-center gap-1"
                title={locale === "TH" ? "ความคิดเห็น" : "Comments"}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>
                  {proj.commentsCount ?? (proj.comments ?? []).length}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-1.5 flex items-baseline gap-2 min-w-0">
            <h3 className="text-[15.5px] font-medium text-[var(--color-secondary)] truncate group-hover:text-[var(--color-action)] transition-colors">
              {proj.title}
            </h3>
            {proj.teamName && (
              <span className="text-[11.5px] font-medium text-[var(--color-text-muted)] truncate shrink-0 max-w-[140px]">
                · {proj.teamName}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)] line-clamp-1">
            {proj.tagline}
          </p>
        </div>

        {/* Funding Progress (or Showcase-only indicator) + Action Buttons */}
        <div className="space-y-2.5">
          {hasFunding && goalThb > 0 ? (
            <div>
              <div className="flex items-baseline justify-between gap-2 text-[11.5px] tabular-nums">
                <span>
                  <strong className="font-medium text-[var(--color-secondary)]">
                    ฿{raisedThb.toLocaleString()}
                  </strong>{" "}
                  <span className="text-[var(--color-text-muted)]">
                    / ฿{goalThb.toLocaleString()}
                  </span>
                </span>
                <span className="font-medium" style={{ color: catColor }}>
                  {locale === "TH" ? "ระดมทุน" : "Funding"} {pct}%
                </span>
              </div>
              <div className="mt-1 h-[5px] w-full rounded-full bg-[#eceef2] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(4, pct)}%`,
                    backgroundColor: catColor,
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="text-[11.5px] text-[var(--color-text-muted)]">
              {locale === "TH"
                ? "โหมดแสดงผลงาน (Showcase เท่านั้น)"
                : "Showcase Only · No Funding Goal"}
            </div>
          )}

          <div
            className="pt-2 border-t border-[var(--color-border-subtle)]/60 flex flex-wrap items-center justify-between gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              href={`/projects/${proj.slug}?update=1`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 h-[30px] rounded-[8px] border border-[var(--color-action)]/40 bg-white px-3 text-[12px] font-medium text-[var(--color-action)] hover:bg-[var(--color-action)]/8 transition-colors"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              <span>
                {locale === "TH" ? "โพสต์ความคืบหน้า" : "Post Update"}
              </span>
            </Link>

            <div className="flex items-center gap-1.5">
              <Link
                href={`/projects/create?edit=${proj.publicId}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center h-[30px] rounded-[8px] border border-[var(--color-border-subtle)] bg-white px-2.5 text-[12px] font-medium text-[var(--color-secondary)] hover:border-black/35 hover:bg-neutral-50 transition-colors"
              >
                {locale === "TH" ? "แก้ไข" : "Edit"}
              </Link>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRequestDelete(proj);
                }}
                className="inline-flex items-center h-[30px] rounded-[8px] border border-[var(--color-status-error)]/25 bg-white px-2.5 text-[12px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10 transition-colors cursor-pointer"
              >
                {locale === "TH" ? "ลบ" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
