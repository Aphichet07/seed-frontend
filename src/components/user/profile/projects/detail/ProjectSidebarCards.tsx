"use client";

import Link from "next/link";
import { creatorNameToSlug } from "@/lib/user-session";
import { resolvePublicCreator } from "@/mocks/user/public-creators.mock";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { CreatorHoverCard } from "../../../student/public/CreatorHoverCard";

interface ProjectSidebarCardsProps {
  project: CreatedProjectDto;
  locale: SupportedLocale;
  linksHeading: string;
  isOwner?: boolean;
  onSupportClick?: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "S";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/**
 * Sticky right sidebar for `/projects/[slug]`:
 * Funding Status (with Support CTA for visitors), Sprint Plan,
 * Project Team (always showing Owner + approved teammates), and Evidence Links.
 */
export function ProjectSidebarCards({
  project,
  locale,
  linksHeading,
  isOwner = false,
  onSupportClick,
}: ProjectSidebarCardsProps) {
  const isPendingApproval = project.status === "pending_approval";
  const isFunding = Boolean(
    project.isFundingEnabled ?? project.fundingGoalThb
  );
  const visibleTeammates = (project.teammates ?? []).filter(
    (tm) => isOwner || tm.status !== "pending"
  );
  const totalTeamCount = 1 + visibleTeammates.length;

  return (
    <aside className="lg:col-span-4 lg:row-span-2 lg:sticky lg:top-[92px] space-y-4">
      {/* 1. Funding / Support Summary Card */}
      <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            {locale === "TH" ? "สถานะการระดมทุน" : "Funding Status"}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              isPendingApproval
                ? "bg-[var(--color-status-pending)]/15 text-[#9a5800]"
                : isFunding
                  ? "bg-[var(--color-status-success)]/12 text-[#008a00]"
                  : "bg-[#f2f4f8] text-black/70"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPendingApproval
                  ? "bg-[var(--color-status-pending)]"
                  : isFunding
                    ? "bg-[var(--color-status-success)]"
                    : "bg-black/40"
              }`}
            />
            {isPendingApproval
              ? locale === "TH"
                ? "รอแอดมินอนุมัติ"
                : "Pending Review"
              : isFunding
                ? locale === "TH"
                  ? "เปิดรับการสนับสนุน"
                  : "Open for Funding"
                : locale === "TH"
                  ? "โหมดแสดงผลงาน"
                  : "Showcase"}
          </span>
        </div>

        {isFunding && project.fundingGoalThb ? (
          <div>
            <div className="flex items-baseline justify-between gap-2 tabular-nums">
              <span className="text-[24px] font-semibold text-[var(--color-secondary)]">
                ฿0
              </span>
              <span className="text-[13px] text-[var(--color-text-muted)]">
                / ฿{project.fundingGoalThb.toLocaleString()}
              </span>
            </div>
            <div className="mt-2 h-[6px] w-full rounded-full bg-[#eceef2] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: "4%",
                  backgroundColor: getCategoryColor(project.category),
                }}
              />
            </div>
            {project.fundingDeadline && (
              <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">
                {locale === "TH" ? "วันสิ้นสุดแคมเปญ " : "Campaign ends on "}
                <span className="font-medium text-[var(--color-secondary)] tabular-nums">
                  {project.fundingDeadline}
                </span>
              </p>
            )}

            {!isOwner && !isPendingApproval && onSupportClick && (
              <button
                type="button"
                onClick={onSupportClick}
                className="mt-4 inline-flex w-full items-center justify-center h-[42px] px-4 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
              >
                {locale === "TH"
                  ? "สนับสนุนโปรเจกต์นี้ (เริ่มต้น ฿20)"
                  : "Support This Project (From ฿20)"}
              </button>
            )}
          </div>
        ) : (
          <p className="text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
            {locale === "TH"
              ? "โปรเจกต์นี้อยู่ในโหมดแสดงผลงาน (Showcase) ยังไม่ได้ตั้งเป้าหมายการระดมทุน"
              : "This project is currently in Showcase mode with no funding goal set."}
          </p>
        )}

        <div className="pt-3 border-t border-[var(--color-border-subtle)]/70 flex items-center justify-between text-[12.5px]">
          <span className="text-[var(--color-text-muted)]">
            {locale === "TH" ? "ผู้สร้างโปรเจกต์" : "Creator"}
          </span>
          <span className="font-medium text-[var(--color-secondary)]">
            {project.creatorName}
          </span>
        </div>
      </div>

      {/* 2. Sprint Plan Card */}
      {project.sprints && project.sprints.length > 0 && (
        <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
              {locale === "TH" ? "แผน Sprint Plan" : "Sprint Plan"}
            </h2>
            <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
              {project.sprints.length} {locale === "TH" ? "รอบ" : "sprints"}
            </span>
          </div>
          <div className="space-y-2.5">
            {project.sprints.map((spr, idx) => (
              <div
                key={spr.id}
                className="rounded-[10px] border border-[var(--color-border-subtle)]/80 bg-[#fafbfd] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-[5px] bg-[var(--color-action)]/10 px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--color-action)]">
                      Sprint {idx + 1}
                    </span>
                    {isFunding && spr.budgetThb && (
                      <span className="text-[11.5px] font-medium text-[var(--color-secondary)] tabular-nums">
                        ฿{spr.budgetThb.toLocaleString()}
                      </span>
                    )}
                  </div>
                  {spr.targetDate && (
                    <span className="text-[11px] text-[var(--color-text-muted)] tabular-nums">
                      {spr.targetDate}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13.5px] font-medium text-[var(--color-secondary)] leading-snug">
                  {spr.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)] leading-snug">
                  {spr.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Project Team Card (Always displays Owner + Approved Teammates for PS-11) */}
      <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
            {project.teamName
              ? project.teamName
              : locale === "TH"
                ? "สมาชิกทีม"
                : "Project Team"}
          </h2>
          <span className="text-[11.5px] text-[var(--color-text-muted)] tabular-nums">
            {totalTeamCount} {locale === "TH" ? "คน" : totalTeamCount === 1 ? "member" : "members"}
          </span>
        </div>

        <div className="space-y-2.5">
          {/* Owner / Project Lead (Clickable + Hover Profile Preview) */}
          {(() => {
            const ownerProfile = resolvePublicCreator(project.creatorName);
            return (
              <div className="flex items-center justify-between gap-2.5 text-[12.5px]">
                <CreatorHoverCard
                  creatorName={project.creatorName}
                  locale={locale}
                  placement="left"
                  fromProjectSlug={project.slug}
                >
                  <Link
                    href={`/profile/${creatorNameToSlug(project.creatorName)}?from=${encodeURIComponent(`/projects/${project.slug}`)}`}
                    className="group/member flex items-center gap-2.5 min-w-0 rounded-[8px] py-0.5 -mx-1 px-1 hover:bg-black/[0.03] transition-colors"
                  >
                    {ownerProfile?.avatarUrl ? (
                      <img
                        src={ownerProfile.avatarUrl}
                        alt={project.creatorName}
                        className="h-[34px] w-[34px] shrink-0 rounded-full object-cover ring-1 ring-black/10 bg-neutral-100"
                      />
                    ) : (
                      <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[11px] font-semibold text-white">
                        {getInitials(project.creatorName)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-[var(--color-secondary)] group-hover/member:text-[var(--color-action)] group-hover/member:underline truncate transition-colors">
                        {project.creatorName}
                      </p>
                      <p className="text-[11.5px] text-[var(--color-text-muted)] truncate">
                        {locale === "TH" ? "หัวหน้าโปรเจกต์" : "Project Owner"}
                        {project.faculty ? ` · ${project.faculty}` : ""}
                      </p>
                    </div>
                  </Link>
                </CreatorHoverCard>
                <span className="rounded-[5px] bg-[var(--color-action)]/10 px-2 py-0.5 text-[10.5px] font-medium text-[var(--color-action)] shrink-0">
                  {locale === "TH" ? "ผู้สร้าง" : "Lead"}
                </span>
              </div>
            );
          })()}

          {/* Teammates (Clickable + Hover Profile Preview) */}
          {visibleTeammates.map((tm) => {
            const displayName = tm.name ?? tm.email;
            const memberProfile = resolvePublicCreator(displayName);
            return (
              <div
                key={tm.email}
                className="flex items-center justify-between gap-2.5 text-[12.5px]"
              >
                <CreatorHoverCard
                  creatorName={displayName}
                  locale={locale}
                  placement="left"
                  fromProjectSlug={project.slug}
                >
                  <Link
                    href={`/profile/${creatorNameToSlug(displayName)}?from=${encodeURIComponent(`/projects/${project.slug}`)}`}
                    className="group/member flex items-center gap-2.5 min-w-0 rounded-[8px] py-0.5 -mx-1 px-1 hover:bg-black/[0.03] transition-colors"
                  >
                    {memberProfile?.avatarUrl ? (
                      <img
                        src={memberProfile.avatarUrl}
                        alt={displayName}
                        className="h-[34px] w-[34px] shrink-0 rounded-full object-cover ring-1 ring-black/10 bg-neutral-100"
                      />
                    ) : (
                      <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#eef1f6] text-[11px] font-semibold text-[var(--color-secondary)]">
                        {getInitials(displayName)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-[var(--color-secondary)] group-hover/member:text-[var(--color-action)] group-hover/member:underline truncate transition-colors">
                        {displayName}
                      </p>
                      <p className="text-[11.5px] text-[var(--color-text-muted)] truncate">
                        {tm.position}
                      </p>
                    </div>
                  </Link>
                </CreatorHoverCard>
                {tm.status === "pending" && isOwner && (
                  <span className="rounded-[5px] px-2 py-0.5 text-[10.5px] font-medium shrink-0 bg-[var(--color-status-pending)]/15 text-[#9a5800]">
                    {locale === "TH" ? "รอยืนยัน" : "Pending"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Links & Evidence Card */}
      {(project.githubUrl || project.figmaUrl || project.videoUrl) && (
        <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-2.5 shadow-xs">
          <h2 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
            {linksHeading}
          </h2>
          <div className="space-y-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[10px] border border-[var(--color-border-subtle)]/75 bg-[#fafbfd] px-3 py-2 hover:border-black/25 hover:bg-white transition-colors"
              >
                <span className="text-[12.5px] font-semibold text-[var(--color-secondary)] shrink-0">
                  GitHub
                </span>
                <span className="flex items-center gap-1 min-w-0 text-[12.5px] text-[var(--color-action)] group-hover:underline">
                  <span className="truncate">
                    {project.githubUrl.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                  <span className="shrink-0">↗</span>
                </span>
              </a>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[10px] border border-[var(--color-border-subtle)]/75 bg-[#fafbfd] px-3 py-2 hover:border-black/25 hover:bg-white transition-colors"
              >
                <span className="text-[12.5px] font-semibold text-[var(--color-secondary)] shrink-0">
                  Figma
                </span>
                <span className="flex items-center gap-1 min-w-0 text-[12.5px] text-[var(--color-action)] group-hover:underline">
                  <span className="truncate">
                    {project.figmaUrl.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                  <span className="shrink-0">↗</span>
                </span>
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[10px] border border-[var(--color-border-subtle)]/75 bg-[#fafbfd] px-3 py-2 hover:border-black/25 hover:bg-white transition-colors"
              >
                <span className="text-[12.5px] font-semibold text-[var(--color-secondary)] shrink-0">
                  Video
                </span>
                <span className="flex items-center gap-1 min-w-0 text-[12.5px] text-[var(--color-action)] group-hover:underline">
                  <span className="truncate">
                    {project.videoUrl.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                  <span className="shrink-0">↗</span>
                </span>
              </a>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
