"use client";

import { useState } from "react";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import type {
  CreatorDisciplineDto,
  CreatorDisciplineId,
  ShowcasePortfolioDto,
} from "@/types/user/landing";
import { PortfolioPreviewCard } from "./PortfolioPreviewCard";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";

interface TalentShowcaseSectionProps {
  disciplines: CreatorDisciplineDto[];
  portfolios: Record<CreatorDisciplineId, ShowcasePortfolioDto>;
  t: LandingTranslations["showcase"];
}

/**
 * Verified University Talent Showcase section with Design System Category Colors
 * and responsive discipline switching.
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
      className="w-full px-5 sm:px-10 lg:px-[132px] pt-[36px] pb-[96px] lg:pb-[150px]"
    >
      <div className="mx-auto max-w-[1215px]">
        {/* Section Heading */}
        <RevealOnScroll>
          <div>
            <p className="text-[16px] font-normal [:lang(th)_&]:font-bold text-[var(--color-action)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-[6px] text-[26px] sm:text-[32px] font-medium leading-[1.2] text-[var(--color-secondary)]">
              {t.heading}
            </h2>
            <p className="mt-[10px] text-[14px] font-normal text-[var(--color-text-muted)] max-w-[780px]">
              {t.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        {/* Left discipline tabs + Right portfolio frame */}
        <div className="mt-[36px] lg:mt-[56px] grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-8">
          {/* Discipline Selector */}
          <div
            role="tablist"
            aria-label="Creator disciplines"
            className="lg:col-span-3 flex lg:flex-col gap-2.5 lg:gap-[22px] lg:pt-[84px] overflow-x-auto pb-2 lg:pb-0 -mx-1 px-1"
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
                      ? ({
                          "--cat-color": categoryColor,
                        } as React.CSSProperties)
                      : undefined
                  }
                  className={`group flex items-center gap-3 text-left whitespace-nowrap transition-all duration-200 cursor-pointer rounded-full lg:rounded-none px-4 py-2 lg:px-0 lg:py-0 ${
                    isSelected
                      ? "bg-[var(--cat-color)] text-white lg:bg-transparent lg:text-[var(--color-secondary)] text-[15px] lg:text-[28px] [:lang(th)_&]:lg:text-[22px] font-medium shadow-sm lg:shadow-none"
                      : "bg-[#f3f4f6] text-[#1a1a1a]/70 hover:bg-[#e5e7eb] lg:bg-transparent lg:hover:bg-transparent lg:hover:text-[var(--color-secondary)] text-[14px] lg:text-[24px] [:lang(th)_&]:lg:text-[18px] font-normal"
                  }`}
                >
                  <span
                    className={`hidden lg:inline-block h-[10px] w-[10px] rounded-full transition-all duration-300 ${
                      isSelected ? "scale-100" : "scale-0 group-hover:scale-75"
                    }`}
                    style={{
                      backgroundColor: isSelected
                        ? categoryColor
                        : `${categoryColor}55`,
                    }}
                  />
                  <span>{t.disciplines[discipline.id]}</span>
                </button>
              );
            })}
          </div>

          {/* Portfolio Preview with smooth transition on discipline change */}
          <div className="lg:col-span-9">
            <div
              key={activePortfolio.disciplineId}
              className="animate-fade-in-slide"
            >
              <PortfolioPreviewCard portfolio={activePortfolio} t={t} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
