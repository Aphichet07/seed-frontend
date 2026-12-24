"use client";

import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";

interface ProjectSidebarCardsProps {
  project: CreatedProjectDto;
  locale: SupportedLocale;
  linksHeading: string;
}

/**
 * Sticky right sidebar for `/projects/[slug]`:
 * Funding Status, Sprint Plan, Project Team, and Evidence Links.
 */
export function ProjectSidebarCards({
  project,
  locale,
  linksHeading,
}: ProjectSidebarCardsProps) {
  const isPendingApproval = project.status === "pending_approval";

  return (
    <aside className="lg:col-span-4 lg:row-span-2 lg:sticky lg:top-[92px] space-y-4">
      {/* 1. Funding / Support Summary Card */}
      <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
            {locale === "TH" ? "สถานะการระดมทุน" : "Funding Status"}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${isPendingApproval
                ? "bg-[var(--color-status-pending)]/15 text-[#9a5800]"
                : "bg-[var(--color-status-success)]/12 text-[#008a00]"
              }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isPendingApproval
                  ? "bg-[var(--color-status-pending)]"
                  : "bg-[var(--color-status-success)]"
                }`}
            />
            {isPendingApproval
              ? locale === "TH"
                ? "รอแอดมินอนุมัติ"
                : "Pending Review"
              : locale === "TH"
                ? "เปิดรับการสนับสนุน"
                : "Open for Funding"}
          </span>
        </div>

        {project.fundingGoalThb ? (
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
                    {spr.budgetThb && (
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

      {/* 3. Team Members Card */}
      {(project.teamName ||
        (project.teammates && project.teammates.length > 0)) && (
          <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
                {project.teamName
                  ? project.teamName
                  : locale === "TH"
                    ? "สมาชิกทีม"
                    : "Project Team"}
              </h2>
              {project.teamName && (
                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                  {locale === "TH" ? "ทีม" : "Team"}
                </span>
              )}
            </div>
            <div className="space-y-2">
              {(project.teammates ?? []).map((tm) => (
                <div
                  key={tm.email}
                  className="flex items-center justify-between gap-2 text-[12.5px]"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--color-secondary)] truncate">
                      {tm.name ?? tm.email}
                    </p>
                    <p className="text-[11.5px] text-[var(--color-text-muted)] truncate">
                      {tm.position}
                    </p>
                  </div>
                  {tm.status === "pending" && (
                    <span className="rounded-[5px] px-2 py-0.5 text-[10.5px] font-medium shrink-0 bg-[var(--color-status-pending)]/15 text-[#9a5800]">
                      {locale === "TH" ? "รอยืนยัน" : "Pending"}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      {/* 4. Links & Evidence Card */}
      {(project.githubUrl || project.figmaUrl || project.videoUrl) && (
        <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-2 shadow-xs">
          <h2 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
            {linksHeading}
          </h2>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] text-[var(--color-action)] hover:underline truncate"
            >
              GitHub ↗ {project.githubUrl}
            </a>
          )}
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] text-[var(--color-action)] hover:underline truncate"
            >
              Figma ↗ {project.figmaUrl}
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] text-[var(--color-action)] hover:underline truncate"
            >
              Video ↗ {project.videoUrl}
            </a>
          )}
        </div>
      )}
    </aside>
  );
}
