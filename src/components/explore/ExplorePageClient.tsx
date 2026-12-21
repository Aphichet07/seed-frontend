"use client";

import { useLocale } from "@/components/app-shell/LocaleProvider";
import { EXPLORE_TRANSLATIONS } from "@/i18n/explore.translations";
import type { ExplorePageDataDto } from "@/types/explore";
import { ExploreHeroBanner } from "./ExploreHeroBanner";
import { ProjectFilterBar } from "./ProjectFilterBar";
import { ProjectGrid } from "./ProjectGrid";
import { ProjectSearchBar } from "./ProjectSearchBar";

interface ExplorePageClientProps {
  initialData: ExplorePageDataDto;
}

/**
 * Client orchestrator for the /explore page.
 * Locale comes from LocaleProvider (shared with AppNavbar).
 */
export function ExplorePageClient({ initialData }: ExplorePageClientProps) {
  const { locale } = useLocale();
  const t = EXPLORE_TRANSLATIONS[locale];

  return (
    <main className="w-full px-5 sm:px-8 lg:px-[60px] pt-[24px] pb-20">
      <div className="mx-auto max-w-[1320px]">
        {/* 1. Hero Banner */}
        <ExploreHeroBanner collage={initialData.heroCollage} t={t.hero} />

        {/* 2. Search + Filters (skeleton) */}
        <div className="mt-[24px]">
          <ProjectSearchBar t={t.search} />
        </div>
        <div className="mt-[16px]">
          <ProjectFilterBar t={t.filters} />
        </div>

        {/* 3. Project list (skeleton) */}
        <div className="mt-[48px]">
          <ProjectGrid
            projects={initialData.projects}
            totalProjects={initialData.totalProjects}
            t={t}
          />
        </div>
      </div>
    </main>
  );
}
