"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import { PROFILE_TRANSLATIONS } from "@/i18n/user/profile.translations";
import { ACCESS_TOKEN_STORAGE_KEY } from "@/lib/user-session";
import {
  getCreatorProjects,
  resolvePublicCreator,
} from "@/mocks/user/public-creators.mock";
import { projectService } from "@/services/user/project.service";
import type { SupportedLocale } from "@/types/shared";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { ExploreProjectCard } from "../../explore/ExploreProjectCard";
import { AppNavbar } from "../../shared/AppNavbar";
import { AuthGateModal, type AuthGateReason } from "../../shared/AuthGateModal";

interface PublicStudentProfileClientProps {
  username: string;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return { r: 29, g: 108, b: 226 };
  const intVal = parseInt(match[1], 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

/**
 * Jira PS-12 (SCRUM-84): Public Student Portfolio Profile (`/profile/[username]`).
 * - Matches Student Profile motion banner & portrait avatar aesthetic.
 * - Shows public portfolio details & all published projects (Lead + Teammate).
 * - Includes one-click Share Profile link.
 */
export function PublicStudentProfileClient({
  username,
}: PublicStudentProfileClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [allProjects, setAllProjects] = useState<CreatedProjectDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [backProjectHref, setBackProjectHref] = useState<string | null>(null);
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [authGateReason, setAuthGateReason] =
    useState<AuthGateReason>("interact");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromParam = params.get("from");
      if (fromParam && fromParam.startsWith("/projects/")) {
        setBackProjectHref(fromParam);
      }
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
      setIsLoggedIn(
        Boolean(window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY))
      );
    } catch {
      // Ignore storage errors
    }

    let cancelled = false;
    projectService
      .getPublicProjects()
      .then((list) => {
        if (!cancelled) {
          setAllProjects(list);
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

  const creatorProjects = useMemo(
    () => getCreatorProjects(username, allProjects),
    [username, allProjects]
  );

  const publicStudent = useMemo(
    () => resolvePublicCreator(username, allProjects),
    [username, allProjects]
  );

  const handleCopyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleToggleLike = async (
    e: React.MouseEvent,
    project: CreatedProjectDto
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      setAuthGateReason("interact");
      setAuthGateOpen(true);
      return;
    }
    const updated = await projectService.toggleProjectLike(project.slug);
    if (updated) {
      setAllProjects((prev) =>
        prev.map((p) => (p.publicId === updated.publicId ? updated : p))
      );
    }
  };

  const isTh = locale === "TH";
  const tProfile = PROFILE_TRANSLATIONS[locale];
  const tCreate = CREATE_PROJECT_TRANSLATIONS[locale];

  const rgb = hexToRgb(publicStudent?.bannerColor ?? "#1D6CE2");
  const rgba = (alpha: number) => `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading Public Profile"
        className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
          <div className="hidden sm:block w-[98px] shrink-0" />
          <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
          <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
        </div>

        <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-20 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-32 rounded-[6px]" />
            <Skeleton className="h-9 w-28 rounded-[9px]" />
          </div>
          <Skeleton className="h-[260px] w-full rounded-[24px]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2].map((idx) => (
              <Skeleton key={idx} className="h-[340px] w-full rounded-[12px]" />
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
        labels={tProfile.nav}
        isGuest={!isLoggedIn}
        onRequireAuth={() => {
          setAuthGateReason("nav");
          setAuthGateOpen(true);
        }}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-20">
        {/* Top Bar: Back to Project (when entered from a project) or Back to Explore + Share Profile */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backProjectHref ?? "/explore"}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-black/75 hover:text-[var(--color-action)] transition-colors"
          >
            <span>←</span>
            <span>
              {backProjectHref
                ? isTh
                  ? "กลับไปหน้าโปรเจกต์"
                  : "Back to Project"
                : isTh
                  ? "กลับไปหน้า Explore"
                  : "Back to Explore"}
            </span>
          </Link>

          {publicStudent && (
            <button
              type="button"
              onClick={handleCopyProfileLink}
              className="inline-flex items-center gap-1.5 h-[36px] px-3.5 rounded-[9px] border border-[var(--color-border-subtle)] bg-white text-[13px] font-medium text-[var(--color-secondary)] hover:border-black/35 transition-colors cursor-pointer"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {copiedLink ? (
                  <path d="M20 6 9 17l-5-5" />
                ) : (
                  <>
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                  </>
                )}
              </svg>
              <span>
                {copiedLink
                  ? isTh
                    ? "คัดลอกลิงก์โปรไฟล์แล้ว"
                    : "Profile Link Copied"
                  : isTh
                    ? "แชร์โปรไฟล์"
                    : "Share Profile"}
              </span>
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="mt-5 space-y-6">
            <Skeleton className="h-[260px] w-full rounded-[24px]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2].map((idx) => (
                <Skeleton
                  key={idx}
                  className="h-[340px] w-full rounded-[10px]"
                />
              ))}
            </div>
          </div>
        ) : !publicStudent ? (
          <div className="mt-10 rounded-[24px] border border-[var(--color-border-subtle)] bg-white p-10 text-center space-y-3">
            <h1 className="text-[22px] font-medium text-[var(--color-secondary)]">
              {isTh ? "ไม่พบโปรไฟล์นักศึกษานี้" : "Student profile not found"}
            </h1>
            <p className="text-[14px] text-[var(--color-text-muted)]">
              {isTh
                ? "ลิงก์โปรไฟล์นี้อาจไม่ถูกต้องหรือยังไม่มีผลงานที่เผยแพร่"
                : "This public portfolio link may be invalid or has no published projects yet."}
            </p>
            <Link
              href="/explore"
              className="mt-2 inline-flex items-center justify-center h-[40px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white"
            >
              {isTh ? "สำรวจผลงานทั้งหมด" : "Explore All Projects"}
            </Link>
          </div>
        ) : (
          <div className="mt-5 space-y-8">
            {/* Public Student Portfolio Header (Frameless clean layout matching ProfileHeaderCard) */}
            <section className="w-full">
              {/* Animated Motion Banner using user's custom theme color */}
              <div
                data-dark-surface="true"
                className="relative h-[112px] sm:h-[128px] w-full rounded-[24px] bg-[#06080f] overflow-hidden flex items-center justify-end px-6 sm:px-10 shadow-[0_12px_30px_-16px_rgba(15,23,42,0.35)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 animate-profile-banner-wave"
                  style={{
                    backgroundImage: `linear-gradient(110deg, #000000 0%, ${rgba(0.32)} 25%, ${rgba(0.88)} 50%, ${rgba(0.36)} 75%, #000000 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 left-[22%] h-[200px] w-[380px] rounded-full blur-[44px] animate-profile-aurora-a"
                  style={{
                    background: `radial-gradient(circle, ${rgba(0.85)} 0%, ${rgba(0.4)} 55%, rgba(0,0,0,0) 78%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 right-[14%] h-[180px] w-[320px] rounded-full blur-[44px] animate-profile-aurora-b"
                  style={{
                    background: `radial-gradient(circle, ${rgba(0.62)} 0%, ${rgba(0.28)} 55%, rgba(0,0,0,0) 78%)`,
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
                <p className="relative z-10 text-[22px] sm:text-[32px] font-semibold tracking-tight text-white">
                  {tProfile.header.roleBadge}
                </p>
              </div>

              <div className="pl-2 sm:pl-8 pr-0 pt-5 sm:pt-6 pb-2">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  {/* Left: Overlapping Avatar + Name, Faculty, Bio & Skills */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 flex-1 min-w-0">
                    <img
                      src={publicStudent.avatarUrl}
                      alt={publicStudent.displayName}
                      className="relative z-10 -mt-[72px] sm:-mt-[86px] h-[108px] w-[108px] sm:h-[134px] sm:w-[134px] shrink-0 rounded-full border-4 border-white object-cover shadow-[0_12px_28px_-10px_rgba(15,23,42,0.28)] bg-neutral-100"
                    />

                    <div className="flex-1 min-w-0 space-y-2.5 pt-1">
                      <div className="max-w-[620px] pb-3 border-b border-[var(--color-border-subtle)]/70">
                        <h1 className="text-[22px] sm:text-[26px] font-semibold text-[var(--color-secondary)] leading-tight">
                          {publicStudent.displayName}
                        </h1>
                        <p className="mt-0.5 text-[13.5px] sm:text-[14px] font-normal text-black/75">
                          {publicStudent.major} · {publicStudent.faculty} ·{" "}
                          {publicStudent.university}
                        </p>
                      </div>

                      {publicStudent.bio && (
                        <p className="max-w-[620px] pt-0.5 text-[13.5px] sm:text-[14px] font-normal text-[var(--color-text-muted)] leading-relaxed">
                          {publicStudent.bio}
                        </p>
                      )}

                      {publicStudent.skills.length > 0 && (
                        <div className="pt-1 flex flex-wrap items-center gap-2">
                          {publicStudent.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-[7px] bg-[#f2f4f8] px-2.5 py-1 text-[12px] font-medium text-black/75"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Balanced Stats Card aligned cleanly with profile body */}
                  <div className="lg:mt-1 w-full lg:w-[38%] lg:min-w-[340px] lg:max-w-[460px] lg:min-h-[118px] shrink-0 rounded-[20px] border border-[var(--color-border-subtle)] bg-white px-5 sm:px-7 py-5 sm:py-6 grid grid-cols-3 items-center gap-3 text-center shadow-[0_8px_24px_-18px_rgba(15,23,42,0.12)]">
                    <div>
                      <p className="text-[24px] sm:text-[28px] font-semibold text-[var(--color-action)] leading-tight tabular-nums">
                        {publicStudent.totalFundingDisplay}
                      </p>
                      <p className="mt-1 text-[12px] sm:text-[13px] text-[var(--color-text-muted)]">
                        {tProfile.header.stats.totalFunding}
                      </p>
                    </div>
                    <div>
                      <p className="text-[24px] sm:text-[28px] font-semibold text-[var(--color-secondary)] leading-tight tabular-nums">
                        {publicStudent.allProjectsCount}
                      </p>
                      <p className="mt-1 text-[12px] sm:text-[13px] text-[var(--color-text-muted)]">
                        {tProfile.header.stats.allProjects}
                      </p>
                    </div>
                    <div>
                      <p className="text-[24px] sm:text-[28px] font-semibold text-[var(--color-secondary)] leading-tight tabular-nums">
                        {publicStudent.totalLikesCount}
                      </p>
                      <p className="mt-1 text-[12px] sm:text-[13px] text-[var(--color-text-muted)]">
                        {tProfile.header.stats.totalLikes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Student's Published Portfolio Projects */}
            <section className="border-t border-[var(--color-border-subtle)]/80 pt-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[17px] sm:text-[18px] font-medium text-[var(--color-secondary)]">
                  {isTh
                    ? `ผลงานทั้งหมดของ ${publicStudent.displayName} (${creatorProjects.length})`
                    : `All Projects by ${publicStudent.displayName} (${creatorProjects.length})`}
                </h2>
              </div>

              {creatorProjects.length === 0 ? (
                <div className="rounded-[20px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] p-10 text-center text-[14px] text-[var(--color-text-muted)]">
                  {isTh
                    ? "ยังไม่มีผลงานที่เผยแพร่สาธารณะ"
                    : "No publicly published projects yet."}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {creatorProjects.map((project) => (
                    <ExploreProjectCard
                      key={project.publicId}
                      project={project}
                      locale={locale}
                      categoryLabel={tCreate.categories[project.category]}
                      stageLabel={tCreate.step3.stages[project.stage]}
                      onToggleLike={handleToggleLike}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <AuthGateModal
        open={authGateOpen}
        reason={authGateReason}
        locale={locale}
        onClose={() => setAuthGateOpen(false)}
      />
    </div>
  );
}
