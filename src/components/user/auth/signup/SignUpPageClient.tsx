"use client";

import { useEffect, useState } from "react";
import { AUTH_TRANSLATIONS } from "@/i18n/user/auth.translations";
import type { SupportedLocale } from "@/types/shared";
import { AuthModeTabs } from "../shared/AuthModeTabs";
import { AuthStepper } from "../shared/AuthStepper";
import { AuthTopBar } from "../shared/AuthTopBar";
import { AuthVisualBanner } from "../shared/AuthVisualBanner";
import { SignUpForm } from "./SignUpForm";

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for the /signup page.
 * Syncs EN/TH locale with localStorage & <html lang>.
 */
export function SignUpPageClient() {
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
      {/* Left Animated Showcase Collage Panel (Reused from Login) */}
      <AuthVisualBanner />

      {/* Right Sign Up Content Panel */}
      <main className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-10 lg:px-16 xl:px-[132px] pt-4 sm:pt-[24px] pb-5 sm:pb-6 min-h-screen">
        <div className="mx-auto w-full max-w-[738px] flex flex-col flex-1 animate-fade-in-slide">
          <AuthTopBar
            backHref="/"
            backLabel={t.back}
            locale={locale}
            onLocaleChange={handleLocaleChange}
          />

          {/* 3-Step Onboarding Stepper */}
          <div className="mt-3 sm:mt-3.5">
            <AuthStepper currentStep={1} labels={t.stepper} />
          </div>

          {/* Log In | Sign Up Tabs */}
          <div className="mt-3.5 sm:mt-4">
            <AuthModeTabs
              activeMode="signup"
              loginLabel={t.tabs.login}
              signupLabel={t.tabs.signup}
            />
          </div>

          <div className="mt-4 sm:mt-5 flex-1 flex flex-col">
            <SignUpForm t={t.signup} shared={t.login} />
          </div>
        </div>
      </main>
    </div>
  );
}
