"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FullFrameImage } from "@/components/shared/FullFrameImage";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import { projectService } from "@/services/user/project.service";
import { getCategoryColor } from "@/styles/design-tokens";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { AppNavbar } from "../shared/AppNavbar";
import { AuthGateModal, type AuthGateReason } from "../shared/AuthGateModal";

const LOCALE_STORAGE_KEY = "seeds_locale";
const ACCESS_TOKEN_KEY = "seeds_access_token";
const PAGE_SIZE = 20;
const MOCK_TOTAL_PAGES = 20;

type CategoryFilter = "all" | CreatorDisciplineId;
type ModeFilter = "all" | "funding" | "showcase";
type SortOption = "featured" | "most_liked" | "newest";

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

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.creatorName.toLowerCase().includes(q) ||
          (p.teamName ?? "").toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (sortBy === "most_liked") {
      list.sort((a, b) => (b.likesCount ?? 0) - (a.likesCount ?? 0));
    } else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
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

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-20">
        {/* Page Header */}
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

          {/* Guest Quick Sign-In / Member Create CTA */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/login"
                className="inline-flex items-center justify-center h-[38px] px-4 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors"
              >
                {locale === "TH" ? "เข้าสู่ระบบ" : "Log In"}
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center h-[38px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
              >
                {locale === "TH" ? "สมัครสมาชิก" : "Sign Up"}
              </Link>
            </div>
          ) : (
            <Link
              href="/projects/create"
              className="inline-flex items-center justify-center gap-1.5 h-[38px] px-4 rounded-[9px] bg-[var(--color-action)] text-[13.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>+</span>
              <span>
                {locale === "TH" ? "สร้างโปรเจกต์" : "Create Project"}
              </span>
            </Link>
          )}
        </div>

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
                    ? "ค้นหาชื่อโปรเจกต์ เครื่องมือ หรือทีมพัฒนา..."
                    : "Search projects, tools, or student teams..."
                }
                className="w-full h-[44px] rounded-[11px] border border-[var(--color-border-subtle)] bg-white pl-10 pr-4 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
              />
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
                  className="w-full sm:w-[168px] h-[44px] rounded-[11px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] font-medium text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)] cursor-pointer"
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
                  className="w-full sm:w-[154px] h-[44px] rounded-[11px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[13.5px] font-medium text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-action)] cursor-pointer"
                >
                  <option value="featured">
                    {locale === "TH" ? "แนะนำ" : "Featured"}
                  </option>
                  <option value="most_liked">
                    {locale === "TH" ? "ถูกใจสูงสุด" : "Most Liked"}
                  </option>
                  <option value="newest">
                    {locale === "TH" ? "ล่าสุด" : "Newest"}
                  </option>
                </select>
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
                className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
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
            {displayedProjects.map((project) => {
              const cover =
                project.media.find((m) => m.isCover) ?? project.media[0];
              const isFunding = Boolean(
                project.isFundingEnabled ?? project.fundingGoalThb
              );
              const catColor = getCategoryColor(project.category);
              const memberCount = 1 + (project.teammates ?? []).filter(
                (tm) => tm.status !== "pending"
              ).length;

              return (
                <Link
                  key={project.publicId}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col rounded-[18px] border border-[var(--color-border-subtle)] bg-white overflow-hidden hover:border-black/30 hover:shadow-[0_14px_32px_-20px_rgba(15,23,42,0.22)] transition-all"
                >
                  {/* Full-frame Cover Image (uncropped + color-matched ambient fill) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)]/60">
                    {cover ? (
                      <FullFrameImage
                        src={cover.dataUrl}
                        alt={project.title}
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#f4f5f7] text-[13px] text-[var(--color-text-muted)]">
                        No preview
                      </div>
                    )}

                    {/* Video Indicator Badge */}
                    {project.videoUrl && (
                      <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-[6px] bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-[2px]">
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        <span>{locale === "TH" ? "วิดีโอ" : "Video"}</span>
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div className="space-y-2.5">
                      {/* Category + Stage / Funding Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className="rounded-[6px] px-2 py-0.5 text-[11.5px] font-medium text-white"
                          style={{ backgroundColor: catColor }}
                        >
                          {t.categories[project.category]}
                        </span>

                        {isFunding ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-status-success)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#008a00]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-success)]" />
                            {locale === "TH" ? "ระดมทุน" : "Funding"}
                          </span>
                        ) : (
                          <span className="rounded-[6px] bg-[#f2f4f8] px-2 py-0.5 text-[11px] font-medium text-black/65">
                            {locale === "TH" ? "โชว์เคส" : "Showcase"}
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div>
                        <h2 className="text-[16.5px] font-medium leading-snug text-[var(--color-secondary)] group-hover:text-[var(--color-action)] transition-colors line-clamp-1">
                          {project.title}
                        </h2>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-text-muted)] line-clamp-2">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Funding Goal Bar (when funding enabled) */}
                      {isFunding && project.fundingGoalThb ? (
                        <div className="pt-1 space-y-1">
                          <div className="flex items-center justify-between text-[12px] tabular-nums">
                            <span className="font-medium text-[var(--color-secondary)]">
                              {locale === "TH" ? "เป้าหมาย" : "Goal"} ฿
                              {project.fundingGoalThb.toLocaleString()}
                            </span>
                            <span className="text-[var(--color-text-muted)]">
                              {t.step3.stages[project.stage]}
                            </span>
                          </div>
                          <div className="h-[5px] w-full rounded-full bg-[#eceef2] overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: "35%",
                                backgroundColor: catColor,
                              }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="pt-1 flex items-center gap-1.5 text-[12px] text-[var(--color-text-muted)]">
                          <span>{t.step3.stages[project.stage]}</span>
                          <span>·</span>
                          <span>
                            {memberCount}{" "}
                            {locale === "TH" ? "สมาชิก" : "members"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Footer: Creator / Team + Like & Comment Counts */}
                    <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)]/70 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-medium text-[var(--color-secondary)] truncate">
                          {project.creatorName}
                        </p>
                        {project.teamName && (
                          <p className="text-[11.5px] text-[var(--color-text-muted)] truncate">
                            {project.teamName}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleToggleLike(e, project)}
                          aria-label={
                            locale === "TH" ? "ถูกใจโปรเจกต์" : "Like project"
                          }
                          className={`inline-flex items-center gap-1 rounded-[7px] px-2 py-1 text-[12px] font-medium tabular-nums transition-colors cursor-pointer ${
                            project.isLikedByMe
                              ? "bg-[#e11d48]/10 text-[#e11d48]"
                              : "text-black/60 hover:bg-black/5 hover:text-[var(--color-secondary)]"
                          }`}
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill={project.isLikedByMe ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                          </svg>
                          <span>{project.likesCount ?? 0}</span>
                        </button>

                        <span className="inline-flex items-center gap-1 text-[12px] text-black/55 tabular-nums">
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                          <span>
                            {project.commentsCount ??
                              (project.comments ?? []).length}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Bottom-Right Pagination Control (< 1 / 20 >) — Gated for Guests */}
        {!isLoading && displayedProjects.length > 0 && (
          <div className="mt-8 flex items-center justify-end">
            <nav
              aria-label={locale === "TH" ? "เปลี่ยนหน้าผลงาน" : "Pagination"}
              className="inline-flex items-center gap-1.5 rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={isLoggedIn && currentPage <= 1}
                aria-label={locale === "TH" ? "หน้าก่อนหน้า" : "Previous page"}
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[8px] text-[var(--color-secondary)] hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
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
              </button>

              <span className="px-2.5 text-[13px] font-medium text-[var(--color-secondary)] tabular-nums select-none">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={isLoggedIn && currentPage >= totalPages}
                aria-label={locale === "TH" ? "หน้าถัดไป" : "Next page"}
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[8px] text-[var(--color-secondary)] hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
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
