"use client";

import { useEffect, useState } from "react";
import { AppNavbar } from "@/components/user/app-shell/AppNavbar";
import { EXPLORE_TRANSLATIONS } from "@/i18n/user/explore.translations";
import type { SupportedLocale } from "@/types/shared";

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for the /progress page. (Placeholder — content not designed yet.)
 * Nav labels reuse the Explore translations until Progress gets its own dictionary.
 */
export function ProgressPageClient() {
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
        activeRoute="progress"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

      <main className="w-full px-5 sm:px-8 lg:px-[60px] pt-[24px] pb-20">
        <div className="mx-auto max-w-[1320px]">{/* TODO: Progress content */}</div>
      </main>
    </div>
  );
}
