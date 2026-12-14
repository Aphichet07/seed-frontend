"use client";

import { useState } from "react";
import Link from "next/link";
import type { SupportedLocale } from "@/types/landing";

interface AuthTopBarProps {
  backHref?: string;
  backLabel: string;
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

/**
 * Top bar for Auth pages: "← Back" link + EN/TH language switcher pill.
 * Matches Figma nodes 411:239 and 411:937.
 */
export function AuthTopBar({
  backHref = "/",
  backLabel,
  locale,
  onLocaleChange,
}: AuthTopBarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleSelectLocale = (nextLocale: SupportedLocale) => {
    onLocaleChange(nextLocale);
    setLangMenuOpen(false);
  };

  return (
    <div className="flex items-center justify-between w-full">
      <Link
        href={backHref}
        className="group inline-flex items-center gap-2 text-[15px] font-normal text-[var(--color-secondary)] hover:text-[var(--color-action)] transition-colors"
      >
        <img
          src="/assets/auth/icon-arrow-back.svg"
          alt=""
          width={19}
          height={19}
          className="block w-[19px] h-[19px] transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        <span>{backLabel}</span>
      </Link>

      <div className="relative">
        <button
          type="button"
          onClick={() => setLangMenuOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={langMenuOpen}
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
              langMenuOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {langMenuOpen && (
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
    </div>
  );
}
