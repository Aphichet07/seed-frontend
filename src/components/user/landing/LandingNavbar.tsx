"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { SupportedLocale } from "@/types/shared";

interface LandingNavbarProps {
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
  t: LandingTranslations["nav"];
}

export function LandingNavbar({
  locale,
  onLocaleChange,
  t,
}: LandingNavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const langCloseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [langMenuOpen]);

  const handleLangMouseEnter = () => {
    if (langCloseTimerRef.current) {
      window.clearTimeout(langCloseTimerRef.current);
      langCloseTimerRef.current = null;
    }
  };

  const handleLangMouseLeave = () => {
    if (!langMenuOpen) return;
    langCloseTimerRef.current = window.setTimeout(() => {
      setLangMenuOpen(false);
    }, 220);
  };

  useEffect(() => {
    let rafId = 0;

    const checkDarkOverlap = () => {
      setIsScrolled(window.scrollY > 18);

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-dark-surface="true"]'
      );
      let overDark = false;
      const navTop = 14;
      const navBottom = 78;
      for (const el of darkSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top < navBottom && rect.bottom > navTop) {
          overDark = true;
          break;
        }
      }
      setIsOverDark(overDark);
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkDarkOverlap);
    };

    checkDarkOverlap();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, []);

  const handleSelectLocale = (nextLocale: SupportedLocale) => {
    onLocaleChange(nextLocale);
    setLangMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 pointer-events-none">
      <div className="mx-auto max-w-[1320px] flex items-center justify-center gap-3 pointer-events-none">
        {/* Main Glossy iPhone-style Liquid Glass Pill Navbar */}
        <nav
          aria-label="Primary"
          className={`${
            isOverDark ? "glass-navbar-dark" : "glass-navbar"
          } pointer-events-auto relative flex items-center justify-between w-full max-w-[820px] h-[58px] sm:h-[64px] rounded-full pl-5 sm:pl-7 pr-2 transition-all duration-300 ${isScrolled
              ? "shadow-[0_14px_42px_-10px_rgba(15,23,42,0.18)] scale-[0.995]"
              : ""
            }`}
        >
          {/* Specular glossy top highlight like iOS glass */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-6 top-[1px] h-[1px] bg-gradient-to-r from-transparent to-transparent ${
              isOverDark ? "via-white/55 opacity-80" : "via-white opacity-95"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full ${
              isOverDark
                ? "bg-gradient-to-b from-white/10 via-transparent to-transparent"
                : "bg-gradient-to-b from-white/50 via-transparent to-blue-500/[0.04]"
            }`}
          />

          {/* Left: Logo + Nav Links */}
          <div className="relative z-10 flex items-center gap-6 lg:gap-10">
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
              aria-label="SEEDS Home"
            >
              <img
                src="/assets/landing/logo-seeds.svg"
                alt="SEEDS Logo"
                width={46}
                height={30}
                className="block h-[30px] w-[46px] transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className={`hidden sm:inline-block text-[16px] font-semibold tracking-tight transition-colors ${
                  isOverDark ? "text-white" : "text-[var(--color-secondary)]"
                }`}
              >
                SEEDs
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-7">
              <a
                href="#impact"
                className={`text-[15px] font-medium transition-colors ${
                  isOverDark
                    ? "text-white/90 hover:text-white"
                    : "text-black/80 hover:text-[var(--color-action)]"
                }`}
              >
                {t.impact}
              </a>
              <a
                href="#showcase"
                className={`text-[15px] font-medium transition-colors ${
                  isOverDark
                    ? "text-white/90 hover:text-white"
                    : "text-black/80 hover:text-[var(--color-action)]"
                }`}
              >
                {t.showcase}
              </a>
              <a
                href="#features"
                className={`text-[15px] font-medium transition-colors ${
                  isOverDark
                    ? "text-white/90 hover:text-white"
                    : "text-black/80 hover:text-[var(--color-action)]"
                }`}
              >
                {t.features}
              </a>
            </div>
          </div>

          {/* Right: Desktop Auth + Mobile Menu Toggle */}
          <div className="relative z-10 flex items-center gap-2 sm:gap-4">
            <Link
              href="/signup"
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-[15px] font-medium transition-colors ${
                isOverDark
                  ? "text-white/90 hover:text-white"
                  : "text-black/85 hover:text-[var(--color-action)]"
              }`}
            >
              {t.signUp}
            </Link>

            <Link
              href="/login"
              className={`btn-shimmer relative inline-flex items-center justify-center h-[44px] sm:h-[48px] px-5 sm:px-7 rounded-full bg-[var(--color-secondary)] text-white text-[14px] sm:text-[15px] font-medium whitespace-nowrap overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.22)] hover:scale-[1.02] active:scale-[0.98] transition-all ${
                isOverDark ? "ring-1 ring-white/20" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full opacity-75"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.28) 0%, rgba(0,0,0,0) 60%)",
                }}
              />
              <span className="relative z-10">{t.logIn}</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`md:hidden inline-flex items-center justify-center h-[42px] w-[42px] rounded-full border transition-colors cursor-pointer ${
                isOverDark
                  ? "bg-white/15 border-white/25 text-white hover:bg-white/25"
                  : "bg-white/70 border-black/10 text-[var(--color-secondary)] hover:bg-white"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Desktop Glossy Language Switcher Pill */}
        <div
          ref={langMenuRef}
          onMouseEnter={handleLangMouseEnter}
          onMouseLeave={handleLangMouseLeave}
          className="relative hidden sm:block shrink-0 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => setLangMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={langMenuOpen}
            className={`${
              isOverDark
                ? "glass-pill-dark text-white"
                : "glass-pill text-[var(--color-secondary)]"
            } flex items-center justify-center gap-2 h-[54px] sm:h-[60px] px-5 rounded-full text-[14px] font-medium hover:scale-[1.02] transition-all cursor-pointer`}
          >
            <img
              src="/assets/landing/icon-globe.svg"
              alt=""
              width={19}
              height={19}
              className={`block w-[19px] h-[19px] shrink-0 transition-all ${
                isOverDark ? "invert brightness-200" : ""
              }`}
            />
            <span>{locale}</span>
            <img
              src="/assets/landing/icon-chevron-down.svg"
              alt=""
              width={8}
              height={8}
              className={`block w-[8px] h-[8px] shrink-0 transition-transform duration-200 ${langMenuOpen ? "rotate-180" : ""
                } ${isOverDark ? "invert brightness-200" : ""}`}
            />
          </button>

          {langMenuOpen && (
            <div
              role="listbox"
              aria-label="Select language"
              className={`${
                isOverDark ? "glass-navbar-dark" : "glass-navbar"
              } absolute right-0 mt-2.5 w-[140px] rounded-[20px] p-1.5 space-y-0.5 overflow-hidden z-50 animate-fade-in-slide`}
            >
              {(["EN", "TH"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  role="option"
                  aria-selected={locale === code}
                  onClick={() => handleSelectLocale(code)}
                  className={`w-full px-3.5 py-2 rounded-[13px] text-left text-[14px] font-medium transition-colors cursor-pointer ${
                    isOverDark
                      ? locale === code
                        ? "text-white bg-white/15"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                      : locale === code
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

      {/* Responsive Mobile Frosted Glass Drawer (auto-adapts to dark surfaces) */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-auto max-w-[820px] mt-2.5 pointer-events-auto animate-fade-in-slide">
          <div
            className={`${
              isOverDark ? "glass-navbar-dark" : "glass-navbar"
            } rounded-[28px] p-5 flex flex-col gap-3`}
          >
            <a
              href="#impact"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-2xl text-[15px] font-medium transition-colors ${
                isOverDark
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-[var(--color-secondary)] hover:bg-black/5"
              }`}
            >
              {t.impact}
            </a>
            <a
              href="#showcase"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-2xl text-[15px] font-medium transition-colors ${
                isOverDark
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-[var(--color-secondary)] hover:bg-black/5"
              }`}
            >
              {t.showcase}
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2.5 rounded-2xl text-[15px] font-medium transition-colors ${
                isOverDark
                  ? "text-white/90 hover:bg-white/10 hover:text-white"
                  : "text-[var(--color-secondary)] hover:bg-black/5"
              }`}
            >
              {t.features}
            </a>

            <div
              className={`h-[1px] my-1 ${
                isOverDark ? "bg-white/15" : "bg-black/10"
              }`}
            />

            <div className="flex items-center justify-between gap-3 px-2">
              <Link
                href="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex-1 text-center py-2.5 rounded-full border text-[14px] font-medium transition-colors ${
                  isOverDark
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : "border-black/15 bg-white/70 text-[var(--color-secondary)]"
                }`}
              >
                {t.signUp}
              </Link>
              <div
                className={`flex items-center gap-1 rounded-full p-1 ${
                  isOverDark ? "bg-white/12" : "bg-black/5"
                }`}
              >
                {(["EN", "TH"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSelectLocale(code)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                      isOverDark
                        ? locale === code
                          ? "bg-white text-[var(--color-secondary)] shadow-sm"
                          : "text-white/85 hover:text-white"
                        : locale === code
                          ? "bg-white text-[var(--color-action)] shadow-sm"
                          : "text-black/70"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
