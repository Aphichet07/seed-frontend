"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/shared/Skeleton";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { authService } from "@/services/user/auth.service";
import {
  getStoredUserRole,
  saveUserRole,
  type ActiveUserRole,
} from "@/lib/user-session";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import { PdpaConsentModal } from "../consent/PdpaConsentModal";
import { VerifiedEmailPill } from "../shared/VerifiedEmailPill";

interface InterestsFormProps {
  t: AuthTranslations["interests"];
  verifiedPrefix: string;
  shared: Pick<
    AuthTranslations["login"],
    "legalPrefix" | "termsOfService" | "legalAnd" | "privacyPolicy" | "errors"
  >;
}

interface SampleWorkItem {
  id: string;
  title: string;
  faculty: string;
  fundingBadge: string;
  imageUrl: string;
  featured?: boolean;
}

const INTEREST_CATEGORIES: CreatorDisciplineId[] = [
  "science-tech",
  "art-design",
  "film-animation",
  "game-development",
];

const CATEGORY_SAMPLE_WORKS: Record<CreatorDisciplineId, SampleWorkItem[]> = {
  "science-tech": [
    {
      id: "sci-1",
      title: "Smart IoT Campus Sensor",
      faculty: "KMUTT · Engineering",
      fundingBadge: "฿2,400 raised",
      imageUrl: "/assets/auth/collage-iot.png",
      featured: true,
    },
    {
      id: "sci-2",
      title: "EcoTrack Mobile App",
      faculty: "Applied Computer Science",
      fundingBadge: "78% funded",
      imageUrl: "/assets/auth/collage-app.png",
    },
    {
      id: "sci-3",
      title: "AI Strategy Engine",
      faculty: "Computer Engineering",
      fundingBadge: "Open",
      imageUrl: "/assets/landing/portfolio-boardgame.png",
    },
  ],
  "art-design": [
    {
      id: "art-1",
      title: "Interactive Wave Projection",
      faculty: "Fine Arts & Design",
      fundingBadge: "฿3,200 raised",
      imageUrl: "/assets/landing/portfolio-wave.png",
      featured: true,
    },
    {
      id: "art-2",
      title: "Stand Out Brand Identity",
      faculty: "Communication Design",
      fundingBadge: "92% funded",
      imageUrl: "/assets/auth/collage-standout.png",
    },
    {
      id: "art-3",
      title: "Pop-Art Character Merch",
      faculty: "Visual Illustration",
      fundingBadge: "Open",
      imageUrl: "/assets/landing/portfolio-cat-burger.png",
    },
  ],
  "film-animation": [
    {
      id: "film-1",
      title: "Neon Drift — 3D Short Film",
      faculty: "Media Arts & Film",
      fundingBadge: "฿4,100 raised",
      imageUrl: "/assets/landing/portfolio-character.png",
      featured: true,
    },
    {
      id: "film-2",
      title: "Case 09 — Detective Doc",
      faculty: "Film Production",
      fundingBadge: "84% funded",
      imageUrl: "/assets/auth/collage-board.png",
    },
    {
      id: "film-3",
      title: "Motion Title Sequence",
      faculty: "2D/3D Animation",
      fundingBadge: "Open",
      imageUrl: "/assets/landing/portfolio-wave.png",
    },
  ],
  "game-development": [
    {
      id: "game-1",
      title: "Siam Kingdom Board Game",
      faculty: "Game Design Studio",
      fundingBadge: "฿1,800 raised",
      imageUrl: "/assets/landing/portfolio-boardgame.png",
      featured: true,
    },
    {
      id: "game-2",
      title: "Meow Diner — Indie Game",
      faculty: "Game Development",
      fundingBadge: "65% funded",
      imageUrl: "/assets/landing/portfolio-cat-burger.png",
    },
    {
      id: "game-3",
      title: "Cyber Knight — Pixel RPG",
      faculty: "Interactive Media",
      fundingBadge: "Open",
      imageUrl: "/assets/landing/portfolio-character.png",
    },
  ],
};

/**
 * Step 3: Balanced 50/50 Split Category Selector (Left) + Editorial Bento Showcase (Right).
 * - Click-only switching (no accidental hover flicker)
 * - Equal height left & right columns
 * - Skeleton loading on first category load + in-memory category cache for instant revisits
 * - Staggered motion animations per project card
 */
export function InterestsForm({
  t,
  verifiedPrefix,
  shared,
}: InterestsFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("thanakorn.envv@kmutt.ac.th");
  const [signupRole, setSignupRole] = useState<ActiveUserRole>("student");
  const [selected, setSelected] = useState<CreatorDisciplineId[]>([
    "science-tech",
  ]);
  const [activePreview, setActivePreview] =
    useState<CreatorDisciplineId>("science-tech");
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPdpaModal, setShowPdpaModal] = useState(false);
  const [activeLocale, setActiveLocale] = useState<SupportedLocale>("EN");

  // In-memory cache of already-loaded category previews so revisits are instant
  const cachedCategoriesRef = useRef<Set<CreatorDisciplineId>>(
    new Set(["science-tech"])
  );
  const previewTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("seeds_signup_draft");
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft?.email) setEmail(draft.email);
        if (draft?.role === "SUPPORTER") {
          setSignupRole("supporter");
        } else if (draft?.role === "STUDENT_CREATOR") {
          setSignupRole("student");
        } else {
          setSignupRole(getStoredUserRole());
        }
      } else {
        setSignupRole(getStoredUserRole());
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      if (previewTimerRef.current) {
        window.clearTimeout(previewTimerRef.current);
      }
    };
  }, []);

  const handleCategoryClick = (id: CreatorDisciplineId) => {
    setErrorMessage(null);

    // Toggle selection
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

    // Switch preview only on click; use cache if already loaded, else show skeleton
    if (id !== activePreview) {
      setActivePreview(id);

      if (previewTimerRef.current) {
        window.clearTimeout(previewTimerRef.current);
      }

      if (cachedCategoriesRef.current.has(id)) {
        setIsPreviewLoading(false);
      } else {
        setIsPreviewLoading(true);
        previewTimerRef.current = window.setTimeout(() => {
          cachedCategoriesRef.current.add(id);
          setIsPreviewLoading(false);
        }, 280);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (selected.length === 0) {
      setErrorMessage(t.errorSelectAtLeastOne);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.saveInterests({ interests: selected });
      try {
        window.sessionStorage.removeItem("seeds_signup_draft");
      } catch {
        // Ignore storage errors
      }
      // Always show PDPA Consent pop-up for newly registered accounts (both Student & General Public)
      try {
        const savedLocale = window.localStorage.getItem("seeds_locale");
        if (savedLocale === "TH" || savedLocale === "EN") {
          setActiveLocale(savedLocale);
        } else if (document.documentElement.lang === "th") {
          setActiveLocale("TH");
        }
      } catch {
        // Ignore storage errors
      }
      setShowPdpaModal(true);
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewColor = getCategoryColor(activePreview);
  const previewWorks = CATEGORY_SAMPLE_WORKS[activePreview];
  const featuredWork = previewWorks[0];
  const secondaryWorks = previewWorks.slice(1);

  return (
    <div className="flex flex-col flex-1 justify-start">
      {/* Top-right Verified Email Pill (original position) */}
      <div className="flex justify-end mb-1.5">
        <VerifiedEmailPill labelPrefix={verifiedPrefix} email={email} />
      </div>

      {/* Heading */}
      <div>
        <h1 className="text-[19px] sm:text-[21px] font-medium text-[var(--color-secondary)] leading-snug">
          {t.title}
        </h1>
        <p className="mt-0.5 text-[12.5px] sm:text-[14px] font-normal text-black/50 leading-snug">
          {t.subtitle}
        </p>
      </div>

      {/* Counter + Hint */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.5px] sm:text-[12px] text-[var(--color-text-muted)]">
          {t.previewHint}
        </span>
        <span className="text-[12px] font-medium text-[var(--color-secondary)] tabular-nums">
          {t.selectedCountPrefix} ({selected.length}/
          {INTEREST_CATEGORIES.length})
        </span>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-2.5 rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/5 px-4 py-2 text-[13px] text-[var(--color-status-error)] animate-fade-in-slide"
        >
          {errorMessage}
        </div>
      )}

      {/* Fixed Flex Layout: Clean Category List (Left) | Larger Showcase Space (Right) */}
      <form
        id="seeds-interests-form"
        onSubmit={handleSubmit}
        className="mt-3.5"
        noValidate
      >
        <div className="flex flex-col lg:flex-row gap-4 lg:min-h-[360px] lg:h-[clamp(360px,50svh,460px)]">
          {/* LEFT: Clean, Minimal Fixed-Width Category Column */}
          <div className="w-full lg:w-[285px] xl:w-[305px] shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-3 lg:h-full">
            {INTEREST_CATEGORIES.map((categoryId) => {
              const isSelected = selected.includes(categoryId);
              const isPreviewing = activePreview === categoryId;
              const color = getCategoryColor(categoryId);
              const copy = t.categories[categoryId];

              return (
                <button
                  key={categoryId}
                  type="button"
                  onClick={() => handleCategoryClick(categoryId)}
                  aria-pressed={isSelected}
                  style={
                    {
                      "--cat-color": color,
                      backgroundColor: isSelected
                        ? `${color}12`
                        : isPreviewing
                          ? `${color}08`
                          : "#ffffff",
                    } as React.CSSProperties
                  }
                  className={`group flex lg:flex-1 items-center justify-between gap-3 w-full rounded-[14px] border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer hover:border-[var(--cat-color)]/60 hover:shadow-[0_6px_18px_-12px_rgba(15,23,42,0.18)] ${
                    isSelected
                      ? "border-[var(--cat-color)]/80 ring-1 ring-[var(--cat-color)]/20"
                      : isPreviewing
                        ? "border-[var(--cat-color)]/40"
                        : "border-black/[0.1]"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <h2
                      className="text-[15px] font-medium leading-snug truncate"
                      style={{ color }}
                    >
                      {copy.title}
                    </h2>
                    <p className="mt-1 text-[12px] font-normal leading-relaxed text-[var(--color-text-muted)] line-clamp-2">
                      {copy.description}
                    </p>
                  </div>

                  {/* Selection Indicator */}
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isSelected
                        ? "border-transparent text-white"
                        : "border-black/15 bg-white group-hover:border-[var(--cat-color)]/60"
                    }`}
                    style={isSelected ? { backgroundColor: color } : undefined}
                  >
                    {isSelected && (
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Larger Fixed-Height Editorial Showcase Space */}
          <div
            className="relative flex-1 min-w-0 overflow-hidden rounded-[16px] border p-4 flex flex-col h-[340px] sm:h-[380px] lg:h-full transition-colors duration-300"
            style={{
              backgroundColor: `${previewColor}0A`,
              borderColor: `${previewColor}28`,
            }}
          >
            {/* Subtle Ambient Category Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full blur-3xl opacity-25 transition-colors duration-500"
              style={{ backgroundColor: previewColor }}
            />

            {/* Full-Bleed Asymmetric Magazine Bento Grid or Skeleton Loading */}
            {isPreviewLoading ? (
              <div
                role="status"
                aria-label="Loading category preview"
                className="relative z-10 grid grid-cols-12 grid-rows-2 gap-2.5 flex-1 min-h-0"
              >
                <Skeleton className="col-span-12 sm:col-span-7 row-span-1 sm:row-span-2 rounded-[12px] h-full" />
                <Skeleton className="col-span-6 sm:col-span-5 row-span-1 rounded-[12px] h-full" />
                <Skeleton className="col-span-6 sm:col-span-5 row-span-1 rounded-[12px] h-full" />
              </div>
            ) : (
              <div
                key={activePreview}
                className="relative z-10 grid grid-cols-12 grid-rows-2 gap-2.5 flex-1 min-h-0"
              >
                {/* Featured Large Card (Left 7 cols, full height on sm+) */}
                {featuredWork && (
                  <div
                    className="group relative col-span-12 sm:col-span-7 row-span-1 sm:row-span-2 overflow-hidden rounded-[12px] bg-black/5 border border-white/60 shadow-[0_12px_26px_-14px_rgba(15,23,42,0.3)] animate-fade-in-slide"
                    style={{ animationDelay: "0ms" }}
                  >
                    <img
                      src={featuredWork.imageUrl}
                      alt={featuredWork.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-2.5 text-white">
                      <p className="text-[13.5px] sm:text-[14px] font-medium leading-snug truncate">
                        {featuredWork.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/80 truncate">
                        {featuredWork.faculty}
                      </p>
                    </div>
                  </div>
                )}

                {/* 2 Stacked Secondary Cards (Right 5 cols on sm+) */}
                {secondaryWorks.map((work, idx) => (
                  <div
                    key={work.id}
                    className="group relative col-span-6 sm:col-span-5 row-span-1 overflow-hidden rounded-[12px] bg-black/5 border border-white/60 shadow-[0_10px_22px_-14px_rgba(15,23,42,0.28)] animate-fade-in-slide"
                    style={{ animationDelay: `${(idx + 1) * 80}ms` }}
                  >
                    <img
                      src={work.imageUrl}
                      alt={work.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-2.5 bottom-2 text-white">
                      <p className="text-[12px] font-medium leading-tight truncate">
                        {work.title}
                      </p>
                      <p className="text-[10px] text-white/75 truncate">
                        {work.faculty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Bottom CTA + Terms */}
      <div className="mt-5 sm:mt-6">
        <button
          type="submit"
          form="seeds-interests-form"
          disabled={isSubmitting}
          className="btn-shimmer group mb-2.5 flex items-center justify-center gap-2.5 w-full min-h-[46px] py-2.5 px-4 rounded-[10px] bg-[var(--color-action)] text-[14px] sm:text-[15.5px] font-medium text-white text-center shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.995] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? t.submittingButton : t.submitButton}</span>
          {!isSubmitting && (
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0 -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
              <img
                src="/assets/auth/icon-arrow-right-white.svg"
                alt=""
                width={18}
                height={18}
                className="block w-[18px] h-[18px]"
              />
            </span>
          )}
        </button>

        <p className="text-[12px] font-normal text-[var(--color-secondary)]">
          {shared.legalPrefix}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.termsOfService}
          </Link>
          {shared.legalAnd}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.privacyPolicy}
          </Link>
          .
        </p>
      </div>

      {/* First-Time PDPA Privacy Policy Center Pop-up Modal (PS-15) */}
      <PdpaConsentModal
        open={showPdpaModal}
        locale={activeLocale}
        onAccepted={() => {
          try {
            window.localStorage.setItem(
              "seeds_access_token",
              `mock_signup_token_${signupRole}_${Date.now()}`
            );
            saveUserRole(signupRole);
          } catch {
            // Ignore storage errors
          }
          setShowPdpaModal(false);
          router.push("/explore");
        }}
        onDeclined={() => {
          setShowPdpaModal(false);
          router.push("/");
        }}
      />
    </div>
  );
}
