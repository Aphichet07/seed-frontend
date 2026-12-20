"use client";

import { useEffect, useState } from "react";
import { AUTH_TRANSLATIONS } from "@/i18n/user/auth.translations";
import type { SupportedLocale } from "@/types/shared";
import { AuthModeTabs } from "../shared/AuthModeTabs";
import { AuthTopBar } from "../shared/AuthTopBar";
import { AuthVisualBanner } from "../shared/AuthVisualBanner";
import { LoginForm } from "./LoginForm";

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for the /login page.
 * Syncs EN/TH locale with localStorage & <html lang>.
 */
export function LoginPageClient() {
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
      {/* Left Showcase Collage Panel (Desktop) */}
      <AuthVisualBanner />

      {/* Right Login Content Panel */}
      <main className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-10 lg:px-16 xl:px-[132px] pt-5 sm:pt-[55px] pb-8 sm:pb-10 min-h-screen">
        <div className="mx-auto w-full max-w-[738px] flex flex-col flex-1 animate-fade-in-slide">
          <AuthTopBar
            backHref="/"
            backLabel={t.back}
            locale={locale}
            onLocaleChange={handleLocaleChange}
          />

          <div className="mt-12 sm:mt-[72px]">
            <AuthModeTabs
              activeMode="login"
              loginLabel={t.tabs.login}
              signupLabel={t.tabs.signup}
            />
          </div>

          <div className="mt-8 sm:mt-[34px] flex-1 flex flex-col">
            <LoginForm t={t.login} />
          </div>
        </div>
      </main>
    </div>
  );
}
