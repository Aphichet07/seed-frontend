"use client";

import { useEffect, useState } from "react";
import { AppNavbar } from "@/components/user/app-shell/AppNavbar";
import { EXPLORE_TRANSLATIONS } from "@/i18n/user/explore.translations";
import type { SupportedLocale } from "@/types/shared";
import type { ExplorePageDataDto } from "@/types/user/explore";
import { ExploreHeroBanner } from "./ExploreHeroBanner";
import { ProjectFilterBar } from "./ProjectFilterBar";
import { ProjectGrid } from "./ProjectGrid";
import { ProjectSearchBar } from "./ProjectSearchBar";

interface ExplorePageClientProps {
  initialData: ExplorePageDataDto;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for the /explore page.
 * Syncs EN/TH locale with localStorage & <html lang> (same as other user pages).
 */
export function ExplorePageClient({ initialData }: ExplorePageClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors
    }
  };

  const t = EXPLORE_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)]">
      <AppNavbar
        activeRoute="explore"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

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
    </div>
  );
}
