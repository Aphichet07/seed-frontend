"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FullFrameImage } from "@/components/shared/FullFrameImage";
import { creatorNameToSlug } from "@/lib/user-session";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";

interface ExploreProjectCardProps {
  project: CreatedProjectDto;
  locale: SupportedLocale;
  categoryLabel: string;
  stageLabel: string;
  onToggleLike: (e: React.MouseEvent, project: CreatedProjectDto) => void;
}

function formatCardDate(isoDate: string, locale: SupportedLocale): string {
  const ts = Date.parse(isoDate);
  if (!Number.isFinite(ts)) return "";
  return new Intl.DateTimeFormat(locale === "TH" ? "th-TH" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(ts));
}

/**
 * Modular project card displayed in the `/explore` 20-project grid.
 */
export function ExploreProjectCard({
  project,
  locale,
  categoryLabel,
  stageLabel,
  onToggleLike,
}: ExploreProjectCardProps) {
  const router = useRouter();
  const cover = project.media.find((m) => m.isCover) ?? project.media[0];
  const isFunding = Boolean(
    project.isFundingEnabled ?? project.fundingGoalThb
  );
  const catColor = getCategoryColor(project.category);
  const memberCount =
    1 + (project.teammates ?? []).filter((tm) => tm.status !== "pending").length;
  const formattedDate = formatCardDate(project.createdAt, locale);

  return (
    <Link
      href={`/projects/${project.slug}?from=explore`}
      className="group flex flex-col rounded-[10px] border border-[var(--color-border-subtle)] bg-white overflow-hidden hover:border-black/35 hover:shadow-[0_14px_32px_-20px_rgba(15,23,42,0.22)] transition-all"
    >
      {/* Full-frame Cover Image (uncropped + color-matched ambient fill) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)]/60">
        {cover ? (
          <FullFrameImage
            src={cover.dataUrl}
            alt={project.title}
            imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#f4f5f7] text-[13px] text-[var(--color-text-muted)]">
            No preview
          </div>
        )}

        {project.videoUrl && (
          <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-[6px] bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-[2px]">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>{locale === "TH" ? "วิดีโอ" : "Video"}</span>
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span
              className="rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium text-white"
              style={{ backgroundColor: catColor }}
            >
              {categoryLabel}
            </span>

            {isFunding ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-status-success)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#008a00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-success)]" />
                {locale === "TH" ? "ระดมทุน" : "Funding"}
              </span>
            ) : (
              <span className="rounded-[6px] bg-[#f2f4f8] px-2 py-0.5 text-[11px] font-medium text-black/65">
                {locale === "TH" ? "โชว์เคส" : "Showcase"}
              </span>
            )}
          </div>

          <div>
            <h2 className="text-[16.5px] font-medium leading-snug text-[var(--color-secondary)] group-hover:text-[var(--color-action)] transition-colors line-clamp-1">
              {project.title}
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-text-muted)] line-clamp-2">
              {project.tagline}
            </p>
          </div>

          {isFunding && project.fundingGoalThb ? (
            <div className="pt-1 space-y-1">
              <div className="flex items-center justify-between text-[12px] tabular-nums">
                <span className="font-medium text-[var(--color-secondary)]">
                  {locale === "TH" ? "เป้าหมาย" : "Goal"} ฿
                  {project.fundingGoalThb.toLocaleString()}
                </span>
                <span className="text-[var(--color-text-muted)]">
                  {stageLabel}
                </span>
              </div>
              <div className="h-[5px] w-full rounded-full bg-[#eceef2] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: "35%", backgroundColor: catColor }}
                />
              </div>
            </div>
          ) : (
            <div className="pt-1 flex items-center gap-1.5 text-[12px] text-[var(--color-text-muted)]">
              <span>{stageLabel}</span>
              <span>·</span>
              <span>
                {memberCount} {locale === "TH" ? "สมาชิก" : "members"}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)]/70 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                router.push(
                  `/profile/${creatorNameToSlug(project.creatorName)}`
                );
              }}
              className="block max-w-full text-left text-[12.5px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-action)] hover:underline truncate cursor-pointer transition-colors"
            >
              {project.creatorName}
            </button>
            <p className="text-[11.5px] text-[var(--color-text-muted)] truncate tabular-nums">
              {project.teamName
                ? `${locale === "TH" ? "ทีม: " : "Team: "}${project.teamName}`
                : ""}
              {project.teamName && formattedDate ? " · " : ""}
              {formattedDate}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={(e) => onToggleLike(e, project)}
              aria-label={locale === "TH" ? "ถูกใจโปรเจกต์" : "Like project"}
              className={`inline-flex items-center gap-1 rounded-[7px] px-2 py-1 text-[12px] font-medium tabular-nums transition-colors cursor-pointer ${
                project.isLikedByMe
                  ? "bg-[#e11d48]/10 text-[#e11d48]"
                  : "text-black/60 hover:bg-black/5 hover:text-[var(--color-secondary)]"
              }`}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill={project.isLikedByMe ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>{project.likesCount ?? 0}</span>
            </button>

            <span className="inline-flex items-center gap-1 text-[12px] text-black/55 tabular-nums">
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
                {project.commentsCount ?? (project.comments ?? []).length}
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
