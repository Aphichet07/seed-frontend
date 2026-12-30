"use client";

import { useEffect, useState } from "react";
import { LANDING_TRANSLATIONS } from "@/i18n/user/landing.translations";
import type {
  LandingPageDataDto,
  SupportedLocale,
} from "@/types/user/landing";
import { LandingNavbar } from "./LandingNavbar";
import { HeroSection } from "./HeroSection";
import { ImpactMetricsSection } from "./ImpactMetricsSection";
import { TalentShowcaseSection } from "./TalentShowcaseSection";
import { FeaturesSection } from "./FeaturesSection";
import { LandingFooter } from "./LandingFooter";

interface LandingPageClientProps {
  initialData: LandingPageDataDto;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

export function LandingPageClient({ initialData }: LandingPageClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");

  useEffect(() => {
    document.documentElement.classList.add("landing-scroll-snap");
    return () => {
      document.documentElement.classList.remove("landing-scroll-snap");
    };
  }, []);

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

  const t = LANDING_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <LandingNavbar
        locale={locale}
        onLocaleChange={handleLocaleChange}
        t={t.nav}
      />
      <main>
        <HeroSection
          creator={initialData.heroPreviewCreator}
          t={t.hero}
          showcaseTabs={t.showcase.tabs}
        />
        <ImpactMetricsSection
          metrics={initialData.impactMetrics}
          t={t.impact}
          locale={locale}
        />
        <TalentShowcaseSection
          disciplines={initialData.disciplines}
          portfolios={initialData.showcasePortfolios}
          t={t.showcase}
        />
        <FeaturesSection cards={initialData.researchCards} t={t.features} />
      </main>
      <LandingFooter t={t.footer} />
    </div>
  );
}
