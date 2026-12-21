"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { SupportedLocale } from "@/types/landing";

const LOCALE_STORAGE_KEY = "seeds_locale";

interface LocaleContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * Shares the EN/TH locale between AppNavbar (in the layout) and page content.
 * Syncs with localStorage & <html lang>, same key as Landing and Login pages.
 */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>("EN");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocaleState(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLocale = (nextLocale: SupportedLocale) => {
    setLocaleState(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside <LocaleProvider>");
  }
  return context;
}
