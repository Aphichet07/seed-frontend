"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { authService } from "@/services/user/auth.service";
import { getCategoryColor } from "@/styles/design-tokens";
import type { CreatorDisciplineId } from "@/types/user/landing";
import { VerifiedEmailPill } from "../shared/VerifiedEmailPill";

interface InterestsFormProps {
  t: AuthTranslations["interests"];
  verifiedPrefix: string;
  shared: Pick<
    AuthTranslations["login"],
    "legalPrefix" | "termsOfService" | "legalAnd" | "privacyPolicy" | "errors"
  >;
}

const INTEREST_CATEGORIES: CreatorDisciplineId[] = [
  "science-tech",
  "art-design",
  "film-animation",
  "game-development",
];

/**
 * Step 3: Select Categories & Topics You Love matching Figma nodes 411:417 & 411:535.
 * Uses SEEDS Design System Category Colors (#0D9488, #EC4899, #EA580C, #7C3AED).
 */
export function InterestsForm({
  t,
  verifiedPrefix,
  shared,
}: InterestsFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("thanakorn.envv@kmutt.ac.th");
  const [selected, setSelected] = useState<CreatorDisciplineId[]>([
    "science-tech",
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("seeds_signup_draft");
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft?.email) setEmail(draft.email);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCategory = (id: CreatorDisciplineId) => {
    setErrorMessage(null);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (selected.length === 0) {
      setErrorMessage(t.errorSelectAtLeastOne);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.saveInterests({ interests: selected });
      try {
        window.sessionStorage.removeItem("seeds_signup_draft");
      } catch {
        // Ignore storage errors
      }
      router.push("/#showcase");
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 justify-between">
      <div>
        {/* Verified Email Badge Row */}
        <div className="flex justify-end mb-2">
          <VerifiedEmailPill labelPrefix={verifiedPrefix} email={email} />
        </div>

        {/* Heading */}
        <div>
          <h1 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] leading-snug">
            {t.title}
          </h1>
          <p className="mt-1 text-[13.5px] sm:text-[16px] font-normal text-black/50 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Selected Counter */}
        <div className="mt-4 flex justify-end">
          <span className="text-[12px] font-medium text-[var(--color-secondary)] tabular-nums">
            {t.selectedCountPrefix} ({selected.length}/
            {INTEREST_CATEGORIES.length})
          </span>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-3 rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/5 px-4 py-3 text-[13px] text-[var(--color-status-error)] animate-fade-in-slide"
          >
            {errorMessage}
          </div>
        )}

        {/* 2x2 Category Selection Grid */}
        <form
          id="seeds-interests-form"
          onSubmit={handleSubmit}
          className="mt-3"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {INTEREST_CATEGORIES.map((categoryId) => {
              const isSelected = selected.includes(categoryId);
              const color = getCategoryColor(categoryId);
              const copy = t.categories[categoryId];

              return (
                <button
                  key={categoryId}
                  type="button"
                  onClick={() => toggleCategory(categoryId)}
                  aria-pressed={isSelected}
                  style={{
                    backgroundColor: `${color}1F`,
                    borderColor: isSelected ? color : "transparent",
                  }}
                  className={`relative flex flex-col items-center justify-center text-center min-h-[168px] sm:min-h-[196px] rounded-[16px] border-2 px-5 py-7 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    isSelected
                      ? "shadow-[0_12px_28px_-14px_rgba(15,23,42,0.22)]"
                      : "hover:opacity-95"
                  }`}
                >
                  {/* Top-right Selected black pill matching Figma 411:535 */}
                  {isSelected && (
                    <span className="absolute top-3 right-3 rounded-full bg-[var(--color-secondary)] px-3 py-1 text-[11px] font-medium text-white animate-fade-in-slide">
                      {t.selectedBadge}
                    </span>
                  )}

                  <h2
                    className="text-[18px] sm:text-[20px] font-medium leading-snug"
                    style={{ color }}
                  >
                    {copy.title}
                  </h2>

                  <p className="mt-2.5 max-w-[240px] text-[13px] sm:text-[14px] font-normal leading-relaxed text-[var(--color-text-muted)]">
                    {copy.description}
                  </p>
                </button>
              );
            })}
          </div>
        </form>
      </div>

      {/* Bottom CTA + Terms */}
      <div className="mt-8 sm:mt-12">
        <button
          type="submit"
          form="seeds-interests-form"
          disabled={isSubmitting}
          className="btn-shimmer group mb-3 flex items-center justify-center gap-2.5 w-full min-h-[48px] py-2.5 px-4 rounded-[10px] bg-[var(--color-action)] text-[14px] sm:text-[16px] font-medium text-white text-center shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.995] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? t.submittingButton : t.submitButton}</span>
          {!isSubmitting && (
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0 -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
              <img
                src="/assets/auth/icon-arrow-right-white.svg"
                alt=""
                width={18}
                height={18}
                className="block w-[18px] h-[18px]"
              />
            </span>
          )}
        </button>

        <p className="text-[12px] font-normal text-[var(--color-secondary)]">
          {shared.legalPrefix}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.termsOfService}
          </Link>
          {shared.legalAnd}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.privacyPolicy}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
