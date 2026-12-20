"use client";

import { useEffect, useState } from "react";
import { AUTH_TRANSLATIONS } from "@/i18n/user/auth.translations";
import type { SupportedLocale } from "@/types/shared";
import { AuthModeTabs } from "../shared/AuthModeTabs";
import { AuthStepper } from "../shared/AuthStepper";
import { AuthTopBar } from "../shared/AuthTopBar";
import { AuthVisualBanner } from "../shared/AuthVisualBanner";
import { VerifyOtpForm } from "./VerifyOtpForm";

const LOCALE_STORAGE_KEY = "seeds_locale";

export function VerifyOtpPageClient() {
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
            backHref="/signup"
            backLabel={t.back}
            locale={locale}
            onLocaleChange={handleLocaleChange}
          />

          <div className="mt-5 sm:mt-6">
            <AuthStepper currentStep={1} labels={t.stepper} />
          </div>

          <div className="mt-5 sm:mt-8">
            <AuthModeTabs
              activeMode="signup"
              loginLabel={t.tabs.login}
              signupLabel={t.tabs.signup}
            />
          </div>

          <div className="mt-6 sm:mt-8 flex-1 flex flex-col">
            <VerifyOtpForm t={t.verifyOtp} shared={t.login} />
          </div>
        </div>
      </main>
    </div>
  );
}
