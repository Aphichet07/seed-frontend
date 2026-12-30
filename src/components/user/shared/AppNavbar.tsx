"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getStoredUserRole, type ActiveUserRole } from "@/lib/user-session";
import type { SupportedLocale } from "@/types/shared";

interface AppNavbarProps {
  activeRoute: "explore" | "progress" | "profile";
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
  labels: {
    explore: string;
    progress: string;
    profile: string;
    createProject?: string;
  };
  /** When true, clicking Progress or Profile invokes `onRequireAuth` instead of navigating */
  isGuest?: boolean;
  onRequireAuth?: (route: "progress" | "profile") => void;
}

/**
 * Sticky Apple Liquid Glass App Navbar sharing the exact visual language
 * and proportions of LandingNavbar, adapted for authenticated app routes
 * (Explore, Progress, Profile).
 */
export function AppNavbar({
  activeRoute,
  locale,
  onLocaleChange,
  labels,
  isGuest = false,
  onRequireAuth,
}: AppNavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const [hasStoredToken, setHasStoredToken] = useState(false);
  const [userRole, setUserRole] = useState<ActiveUserRole>("student");
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const langCloseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncAuth = () => {
      try {
        setHasStoredToken(
          Boolean(window.localStorage.getItem("seeds_access_token"))
        );
        setUserRole(getStoredUserRole());
      } catch {
        // Ignore storage errors
      }
    };
    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("seeds-auth-change", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("seeds-auth-change", syncAuth);
    };
  }, [pathname]);

  // Auto-close language menu on outside click or Escape key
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

  const logoHref = !isGuest && hasStoredToken ? "/explore" : "/";

  useEffect(() => {
    let rafId = 0;
    const checkSurface = () => {
      setIsScrolled(window.scrollY > 18);
      const darkEls = document.querySelectorAll<HTMLElement>(
        '[data-dark-surface="true"]'
      );
      const navTop = 14;
      const navBottom = 78;
      let overlapping = false;
      darkEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < navBottom && rect.bottom > navTop) {
          overlapping = true;
        }
      });
      setIsOverDark(overlapping);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkSurface);
    };

    checkSurface();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const profileHref =
    userRole === "supporter" ? "/supporter/profile" : "/student/profile";

  const navItems = [
    { id: "explore" as const, href: "/explore", label: labels.explore },
    { id: "progress" as const, href: "/progress", label: labels.progress },
    { id: "profile" as const, href: profileHref, label: labels.profile },
  ];

  const handleSelectLocale = (nextLocale: SupportedLocale) => {
    onLocaleChange(nextLocale);
    setLangMenuOpen(false);
  };

  const handleNavItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    itemId: "explore" | "progress" | "profile"
  ) => {
    if (isGuest && (itemId === "progress" || itemId === "profile")) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onRequireAuth?.(itemId);
      return;
    }
    if (itemId === "profile") {
      e.preventDefault();
      setMobileMenuOpen(false);
      const currentRole = getStoredUserRole();
      router.push(
        currentRole === "supporter" ? "/supporter/profile" : "/student/profile"
      );
      return;
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 pointer-events-none">
      <div className="mx-auto max-w-[1320px] flex items-center justify-center gap-3 pointer-events-none">
        {/* Invisible left counterweight matching the EN/TH pill width so the main navbar stays dead-center */}
        <div className="hidden sm:block w-[98px] shrink-0" aria-hidden="true" />

        {/* Main Glossy Apple Liquid Glass Pill Navbar (auto-adapts over dark sections) */}
        <nav
          aria-label="App navigation"
          className={`${isOverDark ? "glass-navbar-dark" : "glass-navbar"} pointer-events-auto relative flex items-center justify-between w-full max-w-[740px] h-[58px] sm:h-[64px] rounded-full pl-5 sm:pl-7 pr-2.5 sm:pr-7 transition-all duration-300 ${
            isScrolled && !isOverDark
              ? "shadow-[0_16px_44px_-10px_rgba(29,108,226,0.22)] scale-[0.995]"
              : isScrolled
                ? "scale-[0.995]"
                : ""
          }`}
        >
          {/* Specular glossy top & bottom rim highlights like iOS 26 Liquid Glass */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-[1px] h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-[1px] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-90"
          />

          {/* Left: Brand Logo + SEEDs */}
          <Link
            href={logoHref}
            className="relative z-10 flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label={logoHref === "/explore" ? "SEEDS Explore" : "SEEDS Home"}
          >
            <img
              src="/assets/landing/logo-seeds.svg"
              alt="SEEDS Logo"
              width={46}
              height={30}
              className="block h-[30px] w-[46px] transition-transform duration-300 group-hover:scale-105"
            />
            <span
              className={`hidden sm:inline-block text-[16px] font-semibold tracking-tight transition-colors duration-300 ${
                isOverDark ? "text-white" : "text-[var(--color-secondary)]"
              }`}
            >
              SEEDs
            </span>
          </Link>

          {/* Center: Desktop Navigation Links (Balanced wide spacing) */}
          <div className="hidden md:flex items-center gap-10 lg:gap-14 absolute left-1/2 -translate-x-1/2 z-10">
            {navItems.map((item) => {
              const isActive = item.id === activeRoute;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavItemClick(e, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? `btn-shimmer relative inline-flex items-center justify-center h-[44px] sm:h-[46px] px-7 sm:px-8 rounded-full bg-[var(--color-secondary)] text-[14px] sm:text-[15px] font-medium whitespace-nowrap text-white overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.22)] hover:scale-[1.02] active:scale-[0.98] transition-all ${
                          isOverDark ? "ring-1 ring-white/20" : ""
                        }`
                      : `inline-flex items-center justify-center h-[42px] px-3 rounded-full text-[15px] font-medium whitespace-nowrap transition-colors duration-300 ${
                          isOverDark
                            ? "text-white/90 hover:text-white"
                            : "text-black/80 hover:text-[var(--color-action)]"
                        }`
                  }
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full opacity-75"
                      style={{
                        background:
                          "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.28) 0%, rgba(0,0,0,0) 60%)",
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Mobile Hamburger (Desktop stays clean & balanced) */}
          <div className="relative z-10 flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle app menu"
              aria-expanded={mobileMenuOpen}
              className={`md:hidden inline-flex items-center justify-center h-[42px] w-[42px] rounded-full border transition-colors cursor-pointer ${
                isOverDark
                  ? "bg-white/15 border-white/25 text-white hover:bg-white/25"
                  : "bg-white/75 border-black/10 text-[var(--color-secondary)] hover:bg-white"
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
          className="relative hidden sm:block w-[98px] shrink-0 pointer-events-auto"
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
            } flex items-center justify-center gap-2 w-full h-[54px] sm:h-[60px] px-4 rounded-full text-[14px] font-medium hover:scale-[1.02] transition-all cursor-pointer`}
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
              className={`block w-[8px] h-[8px] shrink-0 transition-transform duration-200 ${
                langMenuOpen ? "rotate-180" : ""
              } ${isOverDark ? "invert brightness-200" : ""}`}
            />
          </button>

          {langMenuOpen && (
            <div
              role="listbox"
              aria-label="Select language"
              className={`${
                isOverDark
                  ? "bg-[#121622]/95 border border-white/18 shadow-[0_16px_38px_-10px_rgba(0,0,0,0.55)]"
                  : "bg-white/95 border border-black/10 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.22)]"
              } backdrop-blur-xl absolute right-0 mt-2.5 w-[144px] rounded-[20px] p-1.5 space-y-0.5 overflow-hidden z-50 animate-fade-in-slide`}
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

      {/* Mobile Frosted Glass Drawer (auto-adapts to dark surfaces) */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-auto max-w-[820px] mt-2.5 pointer-events-auto animate-fade-in-slide">
          <div
            className={`${
              isOverDark ? "glass-navbar-dark" : "glass-navbar"
            } rounded-[28px] p-5 flex flex-col gap-2.5`}
          >
            {navItems.map((item) => {
              const isActive = item.id === activeRoute;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavItemClick(e, item.id)}
                  className={`px-4 py-2.5 rounded-2xl text-[15px] font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--color-secondary)] text-white shadow-sm ring-1 ring-white/15"
                      : isOverDark
                        ? "text-white/90 hover:bg-white/10 hover:text-white"
                        : "text-[var(--color-secondary)] hover:bg-white/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div
              className={`h-[1px] my-1 ${
                isOverDark ? "bg-white/15" : "bg-black/10"
              }`}
            />

            <div className="flex items-center justify-between gap-3 px-2">
              <span
                className={`text-[13px] font-medium ${
                  isOverDark ? "text-white/75" : "text-[var(--color-text-muted)]"
                }`}
              >
                Language
              </span>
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
