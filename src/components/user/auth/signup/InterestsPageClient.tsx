"use client";

import { useEffect, useState } from "react";
import { AUTH_TRANSLATIONS } from "@/i18n/user/auth.translations";
import type { SupportedLocale } from "@/types/shared";
import { AuthStepper } from "../shared/AuthStepper";
import { AuthTopBar } from "../shared/AuthTopBar";
import { AuthVisualBanner } from "../shared/AuthVisualBanner";
import { InterestsForm } from "./InterestsForm";

const LOCALE_STORAGE_KEY = "seeds_locale";

export function InterestsPageClient() {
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

  const t = AUTH_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen w-full flex bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AuthVisualBanner />

      <main className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-8 lg:px-10 xl:px-14 pt-3.5 sm:pt-[20px] pb-4 sm:pb-5 min-h-screen">
        <div className="mx-auto w-full max-w-[860px] flex flex-col flex-1 animate-fade-in-slide">
          <AuthTopBar
            backHref="/signup/profile-setup"
            backLabel={t.back}
            locale={locale}
            onLocaleChange={handleLocaleChange}
          />

          <div className="mt-2.5 sm:mt-3">
            <AuthStepper currentStep={3} labels={t.stepper} />
          </div>

          {/* Single Step Tab Bar */}
          <div className="mt-2.5 sm:mt-3 w-full border-b border-[var(--color-border-subtle)]">
            <span className="relative inline-block pb-2 text-[15px] sm:text-[17px] font-medium text-[var(--color-action)]">
              {t.interests.tabTitle}
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-action)]" />
            </span>
          </div>

          <div className="mt-2.5 sm:mt-3 flex-1 flex flex-col">
            <InterestsForm
              t={t.interests}
              verifiedPrefix={t.profileSetup.verifiedPrefix}
              shared={t.login}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
