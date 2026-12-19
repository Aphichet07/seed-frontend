"use client";

import { useEffect, useState } from "react";
import { AUTH_TRANSLATIONS } from "@/i18n/user/auth.translations";
import type { SupportedLocale } from "@/types/shared";
import { AuthStepper } from "../shared/AuthStepper";
import { AuthTopBar } from "../shared/AuthTopBar";
import { AuthVisualBanner } from "../shared/AuthVisualBanner";
import { ProfileSetupForm } from "./ProfileSetupForm";

const LOCALE_STORAGE_KEY = "seeds_locale";

export function ProfileSetupPageClient() {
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

      <main className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-10 lg:px-16 xl:px-[132px] pt-5 sm:pt-[55px] pb-8 sm:pb-10 min-h-screen">
        <div className="mx-auto w-full max-w-[738px] flex flex-col flex-1 animate-fade-in-slide">
          <AuthTopBar
            backHref="/signup/verify-otp"
            backLabel={t.back}
            locale={locale}
            onLocaleChange={handleLocaleChange}
          />

          <div className="mt-5 sm:mt-6">
            <AuthStepper currentStep={2} labels={t.stepper} />
          </div>

          {/* Single Step Tab Bar */}
          <div className="mt-5 sm:mt-7 w-full border-b border-[var(--color-border-subtle)]">
            <span className="relative inline-block pb-3 text-[16px] sm:text-[20px] font-medium text-[var(--color-action)]">
              {t.profileSetup.tabTitle}
              <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-action)]" />
            </span>
          </div>

          <div className="mt-4 sm:mt-5 flex-1 flex flex-col">
            <ProfileSetupForm
              t={t.profileSetup}
              roleLabels={t.signup.roles}
              shared={t.login}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
