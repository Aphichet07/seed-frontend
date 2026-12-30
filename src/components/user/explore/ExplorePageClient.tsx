"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import { projectService } from "@/services/user/project.service";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { AppNavbar } from "../shared/AppNavbar";
import { AuthGateModal, type AuthGateReason } from "../shared/AuthGateModal";
import { ExploreHeroBanner } from "./ExploreHeroBanner";
import { ExploreProjectCard } from "./ExploreProjectCard";

const LOCALE_STORAGE_KEY = "seeds_locale";
const ACCESS_TOKEN_KEY = "seeds_access_token";
// 18 items per page fills 6 complete 3-col desktop rows & 9 complete 2-col tablet rows (zero empty gap)
const PAGE_SIZE = 18;
const MOCK_TOTAL_PAGES = 20;

type CategoryFilter = "all" | CreatorDisciplineId;
type ModeFilter = "all" | "funding" | "showcase";
type SortOption = "featured" | "most_liked" | "newest" | "oldest";

function safeTimestamp(iso?: string): number {
  if (!iso) return 0;
  const ts = Date.parse(iso);
  return Number.isFinite(ts) ? ts : 0;
}

/**
 * Builds a single normalized lowercase search haystack covering all visible
 * and metadata fields so multi-word queries work cleanly in both EN and TH.
 */
function buildProjectSearchHaystack(p: CreatedProjectDto): string {
  const catEn = CREATE_PROJECT_TRANSLATIONS.EN.categories[p.category] ?? "";
  const catTh = CREATE_PROJECT_TRANSLATIONS.TH.categories[p.category] ?? "";
  const stageEn = CREATE_PROJECT_TRANSLATIONS.EN.step3.stages[p.stage] ?? "";
  const stageTh = CREATE_PROJECT_TRANSLATIONS.TH.step3.stages[p.stage] ?? "";
  const isFunding = Boolean(p.isFundingEnabled ?? p.fundingGoalThb);
  const modeKeywords = isFunding
    ? "funding micro-funding ระดมทุน สนับสนุน"
    : "showcase โชว์เคส แสดงผลงาน";
  const teammateText = (p.teammates ?? [])
    .filter((tm) => tm.status !== "pending")
    .map((tm) => `${tm.name ?? ""} ${tm.position}`)
    .join(" ");

  return [
    p.title,
    p.tagline,
    p.creatorName,
    p.teamName ?? "",
    p.faculty ?? "",
    p.university ?? "",
    (p.tags ?? []).join(" "),
    catEn,
    catTh,
    stageEn,
    stageTh,
    modeKeywords,
    teammateText,
    p.createdAt ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

/**
 * Interleaves projects round-robin across the 4 disciplines so each 20-item set
 * displays a balanced mix of Science/Tech, Art/Design, Film/Animation, and Game Dev.
 */
function interleaveByCategory(items: CreatedProjectDto[]): CreatedProjectDto[] {
  const buckets = new Map<CreatorDisciplineId, CreatedProjectDto[]>([
    ["science-tech", []],
    ["art-design", []],
    ["film-animation", []],
    ["game-development", []],
  ]);

  for (const item of items) {
    const list = buckets.get(item.category);
    if (list) {
      list.push(item);
    } else {
      buckets.set(item.category, [item]);
    }
  }

  const orderedKeys: CreatorDisciplineId[] = [
    "science-tech",
    "art-design",
    "film-animation",
    "game-development",
  ];
  const result: CreatedProjectDto[] = [];
  let added = true;
  let round = 0;

  while (added) {
    added = false;
    for (const key of orderedKeys) {
      const bucket = buckets.get(key);
      if (bucket && round < bucket.length) {
        result.push(bucket[round]);
        added = true;
      }
    }
    round += 1;
  }

  return result;
}

/**
 * Public Explore feed (`/explore`) showcasing 20+ curated KMUTT student projects.
 * - Guests (no access token) can freely browse all projects and click any card
 *   to inspect `/projects/[slug]` without logging in.
 * - If a guest attempts to Search, Filter, Sort, or Like/Save, a clean
 *   AuthGateModal prompts them to Log In or Sign Up.
 * - Logged-in users can search, filter, sort, and like projects live.
 */
export function ExplorePageClient() {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [projects, setProjects] = useState<CreatedProjectDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters & Pagination (active for logged-in users; gated for guests)
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [modeFilter, setModeFilter] = useState<ModeFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [currentPage, setCurrentPage] = useState(1);

  // Guest Auth Gate Modal
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [authGateReason, setAuthGateReason] =
    useState<AuthGateReason>("search");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
      setIsLoggedIn(Boolean(window.localStorage.getItem(ACCESS_TOKEN_KEY)));
    } catch {
      // Ignore storage errors
    } finally {
      setIsAuthReady(true);
    }

    let cancelled = false;
    projectService
      .getPublicProjects()
      .then((list) => {
        if (!cancelled) {
          setProjects(list);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
  };

  const openAuthGate = (reason: AuthGateReason) => {
    setAuthGateReason(reason);
    setAuthGateOpen(true);
  };

  const handleToggleLike = async (
    e: React.MouseEvent,
    project: CreatedProjectDto
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      openAuthGate("interact");
      return;
    }
    const updated = await projectService.toggleProjectLike(project.slug);
    if (updated) {
      setProjects((prev) =>
        prev.map((item) => (item.slug === updated.slug ? updated : item))
      );
    }
  };

  const filteredProjects = useMemo(() => {
    let list = [...projects];

    if (categoryFilter !== "all") {
      list = list.filter((p) => p.category === categoryFilter);
    }

    if (modeFilter === "funding") {
      list = list.filter(
        (p) => Boolean(p.isFundingEnabled ?? p.fundingGoalThb)
      );
    } else if (modeFilter === "showcase") {
      list = list.filter(
        (p) => !(p.isFundingEnabled ?? Boolean(p.fundingGoalThb))
      );
    }

    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length > 0) {
      list = list.filter((p) => {
        const haystack = buildProjectSearchHaystack(p);
        return tokens.every((token) => haystack.includes(token));
      });
    }

    if (sortBy === "most_liked") {
      list.sort(
        (a, b) =>
          (b.likesCount ?? 0) - (a.likesCount ?? 0) ||
          safeTimestamp(b.createdAt) - safeTimestamp(a.createdAt)
      );
    } else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          safeTimestamp(b.createdAt) - safeTimestamp(a.createdAt) ||
          a.publicId.localeCompare(b.publicId)
      );
    } else if (sortBy === "oldest") {
      list.sort(
        (a, b) =>
          safeTimestamp(a.createdAt) - safeTimestamp(b.createdAt) ||
          a.publicId.localeCompare(b.publicId)
      );
    } else {
      // Featured default: interleave across all categories so 1-20 are nicely mixed
      list = interleaveByCategory(list);
    }

    return list;
  }, [projects, categoryFilter, modeFilter, searchQuery, sortBy]);

  const hasActiveFilter =
    categoryFilter !== "all" ||
    modeFilter !== "all" ||
    searchQuery.trim().length > 0;

  const totalPages = hasActiveFilter
    ? Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE))
    : MOCK_TOTAL_PAGES;

  // Lock each page to at most 20 projects (PAGE_SIZE).
  // For mock pages > 1 when logged in, rotate the curated catalog deterministically
  // until backend paginated sets (`?page=N&limit=20`) are connected.
  const displayedProjects = useMemo(() => {
    if (filteredProjects.length === 0) return [];
    if (hasActiveFilter) {
      const start = (currentPage - 1) * PAGE_SIZE;
      return filteredProjects.slice(start, start + PAGE_SIZE);
    }
    const base = filteredProjects.slice(0, PAGE_SIZE);
    if (currentPage === 1 || base.length === 0) return base;
    const offset = ((currentPage - 1) * 4) % base.length;
    return [...base.slice(offset), ...base.slice(0, offset)];
  }, [filteredProjects, currentPage, hasActiveFilter]);

  const handlePageChange = (nextPage: number) => {
    if (!isLoggedIn) {
      openAuthGate("pagination");
      return;
    }
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === currentPage) return;
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = CREATE_PROJECT_TRANSLATIONS[locale];

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: locale === "TH" ? "ทั้งหมด" : "All Projects" },
    { id: "science-tech", label: t.categories["science-tech"] },
    { id: "art-design", label: t.categories["art-design"] },
    { id: "film-animation", label: t.categories["film-animation"] },
    { id: "game-development", label: t.categories["game-development"] },
  ];

  if (!isAuthReady || isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading Explore"
        className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
          <div className="hidden sm:block w-[98px] shrink-0" />
          <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
          <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
        </div>

        <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20 space-y-6">
          <Skeleton className="h-[320px] sm:h-[390px] w-full rounded-[14px]" />

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Skeleton className="h-[44px] flex-1 rounded-[11px]" />
              <Skeleton className="h-[44px] w-full sm:w-[178px] rounded-[11px]" />
              <Skeleton className="h-[44px] w-full sm:w-[168px] rounded-[11px]" />
            </div>
            <div className="flex items-center gap-2 overflow-hidden">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Skeleton
                  key={idx}
                  className="h-[36px] w-[112px] shrink-0 rounded-[9px]"
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="rounded-[10px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-5 w-20 rounded-[6px]" />
                    <Skeleton className="h-5 w-16 rounded-[6px]" />
                  </div>
                  <Skeleton className="h-5 w-4/5 rounded-[6px]" />
                  <Skeleton className="h-4 w-full rounded-[6px]" />
                  <Skeleton className="h-2 w-full rounded-full" />
                  <div className="flex items-center justify-between pt-2">
                    <Skeleton className="h-4 w-28 rounded-[6px]" />
                    <Skeleton className="h-4 w-16 rounded-[6px]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute="explore"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
        isGuest={!isLoggedIn}
        onRequireAuth={() => openAuthGate("nav")}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Logged-in: Interactive 3D Gallery Sphere / Ring Hero; Guest: Compact Header */}
        {isLoggedIn ? (
          <ExploreHeroBanner locale={locale} projects={projects} />
        ) : (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-[26px] sm:text-[34px] font-medium tracking-[-0.02em] text-[var(--color-secondary)] leading-tight">
                {locale === "TH" ? "สำรวจผลงานนักศึกษา" : "Explore Projects"}
              </h1>
              <p className="mt-1.5 text-[14.5px] sm:text-[15.5px] text-[var(--color-text-muted)] max-w-[600px]">
                {locale === "TH"
                  ? "รวมผลงานนักศึกษา มจธ. ที่ผ่านการยืนยันตัวตน พร้อมรูปภาพ วิดีโอนำเสนอ และรายละเอียดทีมพัฒนา"
                  : "Discover verified KMUTT student showcases and micro-funding projects with real prototypes, videos, and sprint plans."}
              </p>
            </div>

            {/* Guest Quick Sign-In / Sign-Up CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/login"
                className="inline-flex items-center justify-center h-[38px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
              >
                {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center h-[38px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
              >
                {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
              </Link>
            </div>
          </div>
        )}

        {/* Search, Mode Filter & Sort Bar */}
        <section
          aria-label={locale === "TH" ? "ค้นหาและตัวกรอง" : "Search and filters"}
          className="mt-6 space-y-3.5"
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            {/* Search Input */}
            <div
              className="relative flex-1"
              onClick={() => {
                if (!isLoggedIn) openAuthGate("search");
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-black/40"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                readOnly={!isLoggedIn}
                onChange={(e) => {
                  if (!isLoggedIn) {
                    openAuthGate("search");
                    return;
                  }
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                onFocus={(e) => {
                  if (!isLoggedIn) {
                    e.currentTarget.blur();
                    openAuthGate("search");
                  }
                }}
                placeholder={
                  locale === "TH"
                    ? "ค้นหาชื่อโปรเจกต์ คณะ หมวดหมู่ เครื่องมือ หรือทีมพัฒนา..."
                    : "Search project name, faculty, category, tools, or team..."
                }
                className="w-full h-[44px] rounded-[11px] border border-[var(--color-border-subtle)] bg-white pl-10 pr-9 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
              />
              {isLoggedIn && searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  aria-label={locale === "TH" ? "ล้างคำค้นหา" : "Clear search"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-[24px] w-[24px] items-center justify-center rounded-full text-black/45 hover:bg-black/5 hover:text-black transition-colors cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Funding / Showcase Filter */}
            <div className="flex items-center gap-2.5">
              <div
                className="relative flex-1 sm:flex-none"
                onMouseDown={(e) => {
                  if (!isLoggedIn) {
                    e.preventDefault();
                    openAuthGate("filter");
                  }
                }}
              >
                <select
                  aria-label={
                    locale === "TH" ? "โหมดโปรเจกต์" : "Project funding mode"
                  }
                  value={modeFilter}
                  onChange={(e) => {
                    if (!isLoggedIn) {
                      openAuthGate("filter");
                      return;
                    }
                    setModeFilter(e.target.value as ModeFilter);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-[178px] h-[44px] appearance-none rounded-[11px] border border-[var(--color-border-subtle)] bg-white pl-3.5 pr-9 text-[13.5px] font-medium text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)] cursor-pointer"
                >
                  <option value="all">
                    {locale === "TH" ? "ทุกประเภท" : "All Modes"}
                  </option>
                  <option value="funding">
                    {locale === "TH" ? "เปิดรับทุนสนับสนุน" : "Open for Funding"}
                  </option>
                  <option value="showcase">
                    {locale === "TH" ? "แสดงผลงาน (Showcase)" : "Showcase Only"}
                  </option>
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/55"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>

              {/* Sort Select */}
              <div
                className="relative flex-1 sm:flex-none"
                onMouseDown={(e) => {
                  if (!isLoggedIn) {
                    e.preventDefault();
                    openAuthGate("filter");
                  }
                }}
              >
                <select
                  aria-label={locale === "TH" ? "จัดเรียงตาม" : "Sort projects"}
                  value={sortBy}
                  onChange={(e) => {
                    if (!isLoggedIn) {
                      openAuthGate("filter");
                      return;
                    }
                    setSortBy(e.target.value as SortOption);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-[168px] h-[44px] appearance-none rounded-[11px] border border-[var(--color-border-subtle)] bg-white pl-3.5 pr-9 text-[13.5px] font-medium text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)] cursor-pointer"
                >
                  <option value="featured">
                    {locale === "TH" ? "แนะนำ" : "Featured"}
                  </option>
                  <option value="newest">
                    {locale === "TH" ? "ล่าสุด (วันที่)" : "Newest"}
                  </option>
                  <option value="oldest">
                    {locale === "TH" ? "เก่าสุด (วันที่)" : "Oldest"}
                  </option>
                  <option value="most_liked">
                    {locale === "TH" ? "ถูกใจสูงสุด" : "Most Liked"}
                  </option>
                </select>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/55"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          {/* Discipline Category Tabs + Results Count */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {categories.map((cat) => {
                const isActive = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      if (!isLoggedIn) {
                        openAuthGate("filter");
                        return;
                      }
                      setCategoryFilter(cat.id);
                      setCurrentPage(1);
                    }}
                    className={`h-[36px] px-3.5 rounded-[9px] text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--color-secondary)] text-white"
                        : "border border-[var(--color-border-subtle)] bg-white text-black/75 hover:border-black/35 hover:text-[var(--color-secondary)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {!isLoading && (
              <p className="text-[13px] text-[var(--color-text-muted)] tabular-nums">
                {locale === "TH"
                  ? `แสดง ${displayedProjects.length} ผลงาน`
                  : `Showing ${displayedProjects.length} projects`}
              </p>
            )}
          </div>
        </section>

        {/* Project Grid */}
        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                className="rounded-[10px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-5 w-24 rounded-[6px]" />
                  <Skeleton className="h-5 w-4/5 rounded-[6px]" />
                  <Skeleton className="h-4 w-full rounded-[6px]" />
                  <Skeleton className="h-4 w-1/2 rounded-[6px]" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedProjects.length === 0 ? (
          <div className="mt-8 rounded-[20px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] p-12 text-center">
            <h2 className="text-[18px] font-medium text-[var(--color-secondary)]">
              {locale === "TH"
                ? "ไม่พบผลงานที่ตรงกับคำค้นหา"
                : "No projects match your filters"}
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--color-text-muted)]">
              {locale === "TH"
                ? "ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่นดูอีกครั้ง"
                : "Try adjusting your search keywords or clearing your filters."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setModeFilter("all");
                setCurrentPage(1);
              }}
              className="mt-4 inline-flex items-center justify-center h-[38px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 cursor-pointer"
            >
              {locale === "TH" ? "ล้างตัวกรองทั้งหมด" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedProjects.map((project) => (
              <ExploreProjectCard
                key={project.publicId}
                project={project}
                locale={locale}
                categoryLabel={t.categories[project.category]}
                stageLabel={t.step3.stages[project.stage]}
                onToggleLike={handleToggleLike}
              />
            ))}
          </div>
        )}

        {/* Bottom shadcn-style Pagination (< Previous  1 [2] 3 ...  Next >) — Centered */}
        {!isLoading && displayedProjects.length > 0 && (
          <div className="mt-10 flex items-center justify-center">
            <nav
              aria-label={locale === "TH" ? "เปลี่ยนหน้าผลงาน" : "Pagination"}
              className="flex flex-wrap items-center justify-center gap-1"
            >
              {/* Previous */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={isLoggedIn && currentPage <= 1}
                className="inline-flex items-center gap-1.5 h-[36px] px-3 rounded-[8px] text-[13.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.05] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
                <span>{locale === "TH" ? "ก่อนหน้า" : "Previous"}</span>
              </button>

              {/* Page Numbers + Ellipsis */}
              {(() => {
                const pages: (number | "ellipsis")[] = [];
                if (totalPages <= 5) {
                  for (let p = 1; p <= totalPages; p++) pages.push(p);
                } else if (currentPage <= 2) {
                  pages.push(1, 2, 3, "ellipsis");
                } else if (currentPage >= totalPages - 1) {
                  pages.push(
                    1,
                    "ellipsis",
                    totalPages - 2,
                    totalPages - 1,
                    totalPages
                  );
                } else {
                  pages.push(
                    currentPage - 1,
                    currentPage,
                    currentPage + 1,
                    "ellipsis"
                  );
                }

                return pages.map((entry, idx) =>
                  entry === "ellipsis" ? (
                    <span
                      key={`ell-${idx}`}
                      aria-hidden="true"
                      className="inline-flex h-[36px] w-[32px] items-center justify-center text-[14px] tracking-widest text-[var(--color-text-muted)] select-none"
                    >
                      ···
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      aria-current={entry === currentPage ? "page" : undefined}
                      onClick={() => handlePageChange(entry)}
                      className={`inline-flex h-[36px] min-w-[36px] px-2 items-center justify-center rounded-[9px] text-[13.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                        entry === currentPage
                          ? "border border-[var(--color-border-subtle)] bg-[#f4f5f7] text-[var(--color-secondary)] shadow-2xs"
                          : "text-[var(--color-secondary)]/80 hover:bg-black/[0.05] hover:text-[var(--color-secondary)]"
                      }`}
                    >
                      {entry}
                    </button>
                  )
                );
              })()}

              {/* Next */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={isLoggedIn && currentPage >= totalPages}
                className="inline-flex items-center gap-1.5 h-[36px] px-3 rounded-[8px] text-[13.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.05] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <span>{locale === "TH" ? "ถัดไป" : "Next"}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </nav>
          </div>
        )}
      </main>

      {/* Guest Auth Gate Modal */}
      <AuthGateModal
        open={authGateOpen}
        reason={authGateReason}
        locale={locale}
        onClose={() => setAuthGateOpen(false)}
      />
    </div>
  );
}
