"use client";

import { FullFrameImage } from "@/components/shared/FullFrameImage";
import { RichTextContent } from "@/components/shared/RichTextContent";
import type { CreateProjectTranslations } from "@/i18n/user/create-project.translations";
import { stripHtmlToText } from "@/lib/sanitize-html";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import type { StudentProfileDto } from "@/types/user/profile";
import type {
  ProjectMediaItemDto,
  ProjectSprintDto,
  ProjectStage,
} from "@/types/user/project-create";

interface Step4PreviewSectionProps {
  locale: SupportedLocale;
  t: CreateProjectTranslations;
  profile: StudentProfileDto;
  isEditMode: boolean;
  isSubmitting: boolean;
  isVerifiedStudent: boolean;
  title: string;
  tagline: string;
  description: string;
  category: CreatorDisciplineId;
  stage: ProjectStage;
  faculty: string;
  teamName: string;
  bannerImage: ProjectMediaItemDto | null;
  mediaCount: number;
  isFundingEnabled: boolean;
  totalSprintBudget: number;
  fundingGoal: string;
  fundingDeadline: string;
  sprints: ProjectSprintDto[];
  totalTeamMembers: number;
  onBack: () => void;
  onPublish: () => void;
}

/**
 * Step 4 of Create/Edit Project wizard: Live Project Preview Card,
 * Project Summary, and Submission Readiness Checklist.
 */
export function Step4PreviewSection({
  locale,
  t,
  profile,
  isEditMode,
  isSubmitting,
  isVerifiedStudent,
  title,
  tagline,
  description,
  category,
  stage,
  faculty,
  teamName,
  bannerImage,
  mediaCount,
  isFundingEnabled,
  totalSprintBudget,
  fundingGoal,
  fundingDeadline,
  sprints,
  totalTeamMembers,
  onBack,
  onPublish,
}: Step4PreviewSectionProps) {
  return (
    <div key="step-4" className="space-y-6 animate-fade-in-slide">
      <div>
        <h2 className="text-[20px] sm:text-[22px] font-medium text-[var(--color-secondary)]">
          {t.step4.heading}
        </h2>
        <p className="mt-1 text-[13.5px] text-[var(--color-text-muted)]">
          {t.step4.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Live Project Preview Card */}
        <div className="lg:col-span-7 flex flex-col rounded-[20px] border border-[var(--color-border-subtle)] overflow-hidden bg-white shadow-xs">
          <div className="aspect-[16/9] relative overflow-hidden border-b border-[var(--color-border-subtle)]/50">
            {bannerImage ? (
              <FullFrameImage src={bannerImage.dataUrl} alt={title} />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-[#f4f5f7] text-[13px] text-[var(--color-text-muted)]">
                {t.step4.noCoverFallback}
              </div>
            )}
            <span
              className="absolute top-3 left-3 z-20 rounded-[6px] px-2.5 py-1 text-[11.5px] font-medium text-white shadow-xs"
              style={{ backgroundColor: getCategoryColor(category) }}
            >
              {t.categories[category]}
            </span>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[5px] bg-[#f2f4f8] px-2 py-0.5 text-[11.5px] font-medium text-black/70">
                  {t.step3.stages[stage]}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    isFundingEnabled
                      ? "bg-[var(--color-action)]/10 text-[var(--color-action)]"
                      : "bg-black/[0.06] text-[var(--color-text-muted)]"
                  }`}
                >
                  {isFundingEnabled
                    ? locale === "TH"
                      ? `เปิดระดมทุน ฿${Number(totalSprintBudget || fundingGoal || 0).toLocaleString()}`
                      : `Funding ฿${Number(totalSprintBudget || fundingGoal || 0).toLocaleString()}`
                    : locale === "TH"
                      ? "โหมด Showcase"
                      : "Showcase Only"}
                </span>
              </div>

              <h3 className="text-[20px] font-medium text-[var(--color-secondary)] leading-snug">
                {title}
              </h3>
              <p className="text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
                {tagline}
              </p>
              {stripHtmlToText(description) && (
                <div className="pt-2 border-t border-[var(--color-border-subtle)]/50 max-h-[180px] overflow-y-auto">
                  <RichTextContent
                    html={description}
                    className="text-[13px] text-black/75"
                  />
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[var(--color-border-subtle)]/60 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--color-text-muted)]">
              <div className="flex items-center gap-2">
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="font-medium text-[var(--color-secondary)]">
                  {profile.displayName}
                </span>
                {teamName.trim() && <span>· {teamName.trim()}</span>}
              </div>
              <span>{faculty}</span>
            </div>
          </div>
        </div>

        {/* Right: Equal-Height Stacked Project Summary + Submission Checklist */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white p-5 space-y-3">
            <h3 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
              {locale === "TH" ? "สรุปข้อมูลโปรเจกต์" : "Project Summary"}
            </h3>
            <dl className="space-y-2 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">
                  {locale === "TH" ? "ประเภท" : "Mode"}
                </dt>
                <dd className="font-medium text-[var(--color-secondary)]">
                  {isFundingEnabled
                    ? locale === "TH"
                      ? "เปิดระดมทุน (Micro-Funding)"
                      : "Micro-Funding"
                    : locale === "TH"
                      ? "แสดงผลงาน (Showcase)"
                      : "Showcase Only"}
                </dd>
              </div>
              {isFundingEnabled && (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--color-text-muted)]">
                      {locale === "TH" ? "เป้าหมายทุน" : "Funding Goal"}
                    </dt>
                    <dd className="font-medium text-[var(--color-action)] tabular-nums">
                      ฿
                      {Number(
                        totalSprintBudget || fundingGoal || 0
                      ).toLocaleString()}
                    </dd>
                  </div>
                  {fundingDeadline && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[var(--color-text-muted)]">
                        {t.step3.fundingDeadlineLabel}
                      </dt>
                      <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                        {fundingDeadline}
                      </dd>
                    </div>
                  )}
                </>
              )}
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">
                  {locale === "TH" ? "แผน Sprint" : "Sprint Plan"}
                </dt>
                <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                  {sprints.length} {locale === "TH" ? "รอบ" : "sprints"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">
                  {locale === "TH" ? "สมาชิกทีม" : "Team Size"}
                </dt>
                <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                  {totalTeamMembers} {locale === "TH" ? "คน" : "members"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">
                  {locale === "TH" ? "รูปแกลเลอรี" : "Gallery"}
                </dt>
                <dd className="font-medium text-[var(--color-secondary)] tabular-nums">
                  {mediaCount}/10
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex-1 rounded-[18px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-5 space-y-3">
            <h3 className="text-[14.5px] font-medium text-[var(--color-secondary)]">
              {t.step4.checklistTitle}
            </h3>
            {[
              {
                done: Boolean(title.trim() && tagline.trim()),
                label: t.step4.checklistItems.basicInfo,
              },
              {
                done: Boolean(bannerImage),
                label: t.step4.checklistItems.coverSelected,
              },
              {
                done: mediaCount > 0,
                label: `${t.step4.checklistItems.mediaUploaded} (${mediaCount}/10)`,
              },
              {
                done: sprints.length > 0,
                label:
                  locale === "TH"
                    ? `วางแผน Sprint Plan แล้ว (${sprints.length} รอบ)`
                    : `Sprint Plan configured (${sprints.length} sprints)`,
              },
              {
                done: isVerifiedStudent,
                label: t.step4.checklistItems.verifiedCreator,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-start gap-2.5 text-[13px]"
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    row.done
                      ? "bg-[var(--color-status-success)]/15 text-[#008a00]"
                      : "bg-black/8 text-[var(--color-text-muted)]"
                  }`}
                >
                  {row.done ? "✓" : "•"}
                </span>
                <span className="text-[var(--color-secondary)]/85 leading-snug">
                  {row.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 4 Navigation */}
      <div className="pt-3 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-secondary)] hover:border-black/40 transition-colors cursor-pointer"
        >
          <span>←</span>
          <span>{t.step4.backButton}</span>
        </button>

        <button
          type="button"
          onClick={onPublish}
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] py-2.5 px-8 rounded-[10px] bg-[var(--color-action)] text-[15px] font-medium text-white hover:bg-[var(--color-action-hover)] active:scale-[0.99] transition-colors cursor-pointer disabled:opacity-60"
        >
          {isSubmitting
            ? t.step4.submittingButton
            : isEditMode
              ? locale === "TH"
                ? "บันทึกการแก้ไข"
                : "Save Changes"
              : t.step4.submitButton}
        </button>
      </div>
    </div>
  );
}
