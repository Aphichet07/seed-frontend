"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/user/shared/LanguageSwitcher";
import { EXPLORE_TRANSLATIONS } from "@/i18n/user/explore.translations";
import { APP_NAV_COLORS, APP_NAV_TABS } from "./app-nav.config";
import { useLocale } from "./LocaleProvider";

/**
 * Sticky top navbar for signed-in pages:
 * centred glass capsule (logo + Explore / Progress / Profile) + EN/TH switcher on the right.
 * Glass style, sticky behaviour and scroll shadow mirror LandingNavbar.
 * Tabs and colours live in app-nav.config.ts.
 */
export function AppNavbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const t = EXPLORE_TRANSLATIONS[locale].nav;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full mt-3 lg:mt-[24px] px-5 sm:px-8 lg:px-[60px] pt-3 sm:pt-4 pb-2 pointer-events-none">
      <div className="mx-auto max-w-[1320px] flex items-center justify-between gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr]">
        {/* Left spacer keeps the capsule centred on sm+ */}
        <div aria-hidden="true" className="hidden sm:block" />

        {/* Centre: Glass Capsule */}
        <nav
          aria-label="App"
          className={`${APP_NAV_COLORS.capsuleBackground} relative flex min-w-0 items-center gap-0.5 sm:gap-2 h-[50px] p-[3px] sm:pl-5 rounded-full overflow-hidden pointer-events-auto transition-all duration-300 ${
            isScrolled
              ? "shadow-[0_14px_42px_-10px_rgba(15,23,42,0.18)] scale-[0.995]"
              : ""
          }`}
        >
          {/* Specular glossy top highlight like iOS glass (same as LandingNavbar) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-[1px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/50 via-transparent to-blue-500/[0.04]"
          />

          <Link
            href="/"
            aria-label="SEEDS Home"
            className="group relative z-10 hidden min-[440px]:block shrink-0 ml-2 sm:ml-0 mr-1 sm:mr-4"
          >
            <img
              src="/assets/landing/logo-seeds.svg"
              alt="SEEDS Logo"
              width={37}
              height={24}
              className="block h-[24px] w-[37px] transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {APP_NAV_TABS.map((tab) => {
            const isActive =
              pathname === tab.href || pathname.startsWith(`${tab.href}/`);

            return (
              <Link
                key={tab.id}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex shrink-0 items-center justify-center h-[42px] px-3 sm:px-0 sm:w-[140px] rounded-full text-[13px] sm:text-[15px] font-normal whitespace-nowrap transition-colors ${
                  isActive
                    ? `${APP_NAV_COLORS.activeBackground} ${APP_NAV_COLORS.activeText}`
                    : `${APP_NAV_COLORS.inactiveText} ${APP_NAV_COLORS.inactiveHover}`
                }`}
              >
                {t[tab.id]}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switcher (shared component) */}
        <div className="flex shrink-0 justify-end pointer-events-auto">
          <LanguageSwitcher locale={locale} onLocaleChange={setLocale} />
        </div>
      </div>
    </header>
  );
}
