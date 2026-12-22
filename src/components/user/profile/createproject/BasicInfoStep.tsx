"use client";

import { useRef, useState } from "react";
import type { CreateProjectTranslations } from "@/i18n/user/create-project.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import {
  PROJECT_HOOK_MAX_LENGTH,
  type CreateProjectBasicInfoDraft,
} from "@/types/user/create-project";
import type { CreatorDisciplineId } from "@/types/user/landing";

interface BasicInfoStepProps {
  draft: CreateProjectBasicInfoDraft;
  onDraftChange: (draft: CreateProjectBasicInfoDraft) => void;
  onNext: () => void;
  t: CreateProjectTranslations["basicInfo"];
  categoryLabels: CreateProjectTranslations["categories"];
}

type FieldErrors = Partial<Record<"banner" | "projectName" | "hook", string>>;

const CATEGORY_IDS: CreatorDisciplineId[] = [
  "science-tech",
  "art-design",
  "film-animation",
  "game-development",
];

const INPUT_CLASS =
  "w-full h-[45px] rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-4 sm:px-5 text-[15px] text-[var(--color-secondary)] placeholder:text-black/45 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all";

/**
 * Step 1 of Create Project: Banner Image, Project Name, Hook and Category.
 * Validates required fields before moving to step 2.
 */
export function BasicInfoStep({
  draft,
  onDraftChange,
  onNext,
  t,
  categoryLabels,
}: BasicInfoStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (draft.bannerPreviewUrl) URL.revokeObjectURL(draft.bannerPreviewUrl);
    onDraftChange({
      ...draft,
      bannerFile: file,
      bannerPreviewUrl: URL.createObjectURL(file),
    });
    setErrors((prev) => ({ ...prev, banner: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!draft.bannerFile) nextErrors.banner = t.errors.bannerRequired;
    if (!draft.projectName.trim()) nextErrors.projectName = t.errors.projectNameRequired;
    if (!draft.hook.trim()) nextErrors.hook = t.errors.hookRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onNext();
  };

  const categoryColor = getCategoryColor(draft.categoryId);

  return (
    <form onSubmit={handleSubmit} noValidate className="animate-fade-in-slide">
      <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
        {t.sectionTitle}
      </h2>

      <div className="mt-[20px] space-y-[22px]">
        {/* Banner Image */}
        <div>
          <FieldLabel htmlFor="create-project-banner" label={t.bannerLabel} />
          <input
            ref={fileInputRef}
            id="create-project-banner"
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleBannerChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={`group relative mt-2 flex w-full h-[200px] sm:h-[230px] items-center justify-center overflow-hidden rounded-[16px] border-2 border-dashed bg-[var(--color-border-subtle)]/30 transition-colors cursor-pointer hover:border-[var(--color-action)]/60 ${
              errors.banner
                ? "border-[var(--color-status-error)]/60"
                : "border-black/25"
            }`}
          >
            {draft.bannerPreviewUrl ? (
              <>
                <img
                  src={draft.bannerPreviewUrl}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="relative rounded-full bg-[var(--color-secondary)]/60 px-4 py-1.5 text-[13px] font-medium text-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.bannerChange}
                </span>
              </>
            ) : (
              <span className="flex flex-col items-center gap-2.5 text-[var(--color-secondary)]">
                <svg
                  aria-hidden="true"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[var(--color-text-muted)] transition-transform duration-200 group-hover:-translate-y-0.5"
                >
                  <path d="M12 15V4" />
                  <path d="m7 9 5-5 5 5" />
                  <path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
                </svg>
                <span className="text-[14px] font-medium">{t.bannerUploadPrompt}</span>
              </span>
            )}
          </button>
          <FieldError message={errors.banner} />
        </div>

        {/* Project Name */}
        <div>
          <FieldLabel htmlFor="create-project-name" label={t.projectNameLabel} />
          <input
            id="create-project-name"
            type="text"
            value={draft.projectName}
            onChange={(e) => {
              onDraftChange({ ...draft, projectName: e.target.value });
              setErrors((prev) => ({ ...prev, projectName: undefined }));
            }}
            placeholder={t.projectNamePlaceholder}
            maxLength={120}
            className={`mt-2 ${INPUT_CLASS}`}
          />
          <FieldError message={errors.projectName} />
        </div>

        {/* Hook */}
        <div>
          <div className="flex items-end justify-between gap-3">
            <FieldLabel htmlFor="create-project-hook" label={t.hookLabel} />
            <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums whitespace-nowrap">
              {t.hookMaxHint} ({draft.hook.length}/{PROJECT_HOOK_MAX_LENGTH})
            </span>
          </div>
          <input
            id="create-project-hook"
            type="text"
            value={draft.hook}
            onChange={(e) => {
              onDraftChange({ ...draft, hook: e.target.value });
              setErrors((prev) => ({ ...prev, hook: undefined }));
            }}
            placeholder={t.hookPlaceholder}
            maxLength={PROJECT_HOOK_MAX_LENGTH}
            className={`mt-2 ${INPUT_CLASS}`}
          />
          <FieldError message={errors.hook} />
        </div>

        {/* Category */}
        <div>
          <FieldLabel htmlFor="create-project-category" label={t.categoryLabel} />
          <div className="relative mt-2">
            <select
              id="create-project-category"
              value={draft.categoryId}
              onChange={(e) =>
                onDraftChange({
                  ...draft,
                  categoryId: e.target.value as CreatorDisciplineId,
                })
              }
              style={{ color: categoryColor }}
              className={`${INPUT_CLASS} appearance-none pr-12 cursor-pointer`}
            >
              {CATEGORY_IDS.map((id) => (
                <option key={id} value={id} style={{ color: getCategoryColor(id) }}>
                  {categoryLabels[id]}
                </option>
              ))}
            </select>
            <img
              src="/assets/landing/icon-chevron-down.svg"
              alt=""
              width={10}
              height={10}
              className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 block w-[10px] h-[10px]"
            />
          </div>
        </div>
      </div>

      {/* Next CTA — same shimmer + arrow motion as "Continue to Interests" in Sign Up */}
      <div className="mt-[32px] flex justify-end">
        <button
          type="submit"
          className="btn-shimmer group flex items-center justify-center gap-2.5 h-[46px] px-6 rounded-[10px] bg-[var(--color-action)] text-[14px] sm:text-[15px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.995] transition-all cursor-pointer"
        >
          <span>{t.nextButton}</span>
          <span className="inline-flex items-center justify-center w-[18px] h-[18px] -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
            <img
              src="/assets/auth/icon-arrow-right-white.svg"
              alt=""
              width={18}
              height={18}
              className="block w-[18px] h-[18px]"
            />
          </span>
        </button>
      </div>
    </form>
  );
}

function FieldLabel({ htmlFor, label }: { htmlFor: string; label: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]"
    >
      {label}
      <span className="text-[var(--color-status-error)]"> *</span>
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-[12.5px] text-[var(--color-status-error)]">
      {message}
    </p>
  );
}
