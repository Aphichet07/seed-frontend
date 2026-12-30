"use client";

import { useState } from "react";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import type {
  CreatorDisciplineDto,
  CreatorDisciplineId,
  ShowcasePortfolioDto,
} from "@/types/user/landing";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { PortfolioPreviewCard } from "./PortfolioPreviewCard";

interface TalentShowcaseSectionProps {
  disciplines: CreatorDisciplineDto[];
  portfolios: Record<CreatorDisciplineId, ShowcasePortfolioDto>;
  t: LandingTranslations["showcase"];
}

/**
 * Redesigned Proof-First Verified Creator Showcase section.
 * Matches the 2-card PDF structure while strictly preserving SEEDS Design System tokens.
 */
export function TalentShowcaseSection({
  disciplines,
  portfolios,
  t,
}: TalentShowcaseSectionProps) {
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<CreatorDisciplineId>(disciplines[0]?.id ?? "science-tech");

  const activePortfolio =
    portfolios[selectedDiscipline] ?? portfolios["science-tech"];

  return (
    <section
      id="showcase"
      className="w-full lg:snap-start lg:snap-always lg:min-h-[100svh] flex flex-col justify-center bg-[#f8f9fc] border-y border-black/[0.04] px-4 sm:px-8 lg:px-12 xl:px-20 py-[56px] lg:pt-[84px] lg:pb-[24px]"
    >
      <div className="mx-auto w-full max-w-[1215px]">
        {/* Header + Interactive Discipline Filter Pills */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-[640px]">
              <p className="text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.09em] text-[var(--color-action)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-1.5 text-[26px] sm:text-[34px] font-medium leading-[1.14] tracking-[-0.02em] text-[var(--color-secondary)]">
                {t.heading}
              </h2>
              <p className="mt-1.5 text-[14px] sm:text-[15px] font-normal leading-snug text-[var(--color-text-muted)]">
                {t.subtitle}
              </p>
            </div>

            {/* Category Pill Switcher using Figma Category Colors */}
            <div
              role="tablist"
              aria-label="Creator disciplines"
              className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 shrink-0"
            >
              {disciplines.map((discipline) => {
                const isSelected = discipline.id === selectedDiscipline;
                const categoryColor = getCategoryColor(discipline.id);

                return (
                  <button
                    key={discipline.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDiscipline(discipline.id)}
                    style={
                      isSelected
                        ? {
                            backgroundColor: categoryColor,
                            borderColor: categoryColor,
                          }
                        : undefined
                    }
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] sm:text-[14px] whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? "text-white font-medium shadow-sm"
                        : "bg-white border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-black/35 hover:text-[var(--color-secondary)] font-normal"
                    }`}
                  >
                    {!isSelected && (
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: categoryColor }}
                      />
                    )}
                    <span>{t.disciplines[discipline.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* 2-Card Proof-First Showcase */}
        <div className="mt-5 lg:mt-6">
          <div
            key={activePortfolio.disciplineId}
            className="animate-fade-in-slide"
          >
            <PortfolioPreviewCard portfolio={activePortfolio} t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}
