"use client";

import { useState } from "react";
import type { SupportedLocale } from "@/types/landing";

interface LanguageSwitcherProps {
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

/**
 * EN / TH language switcher pill with dropdown.
 * Extracted from AuthTopBar (Figma node 411:937) so every page shares one version.
 */
export function LanguageSwitcher({
  locale,
  onLocaleChange,
}: LanguageSwitcherProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelectLocale = (nextLocale: SupportedLocale) => {
    onLocaleChange(nextLocale);
    setMenuOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={menuOpen}
        className="glass-pill flex items-center justify-center gap-1.5 h-[43px] w-[96px] rounded-full text-[13px] font-medium text-[var(--color-secondary)] hover:scale-[1.02] transition-all cursor-pointer"
      >
        <img
          src="/assets/landing/icon-globe.svg"
          alt=""
          width={18}
          height={18}
          className="block w-[17.76px] h-[17.76px] shrink-0"
        />
        <span>{locale}</span>
        <img
          src="/assets/landing/icon-chevron-down.svg"
          alt=""
          width={7}
          height={7}
          className={`block w-[6.77px] h-[6.77px] shrink-0 transition-transform duration-200 ${
            menuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {menuOpen && (
        <div
          role="listbox"
          aria-label="Select language"
          className="glass-navbar absolute right-0 mt-2 w-[124px] rounded-[18px] py-1.5 z-40 animate-fade-in-slide"
        >
          {(["EN", "TH"] as const).map((code) => (
            <button
              key={code}
              type="button"
              role="option"
              aria-selected={locale === code}
              onClick={() => handleSelectLocale(code)}
              className={`w-full px-4 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                locale === code
                  ? "text-[var(--color-action)] bg-[var(--color-action)]/10"
                  : "text-[var(--color-secondary)] hover:bg-black/5"
              }`}
            >
              {code === "EN" ? "EN — English" : "TH — ไทย"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
