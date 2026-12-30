"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/shared/Skeleton";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import { PROFILE_TRANSLATIONS } from "@/i18n/user/profile.translations";
import {
  getWishlistProjectIds,
  saveWishlistProjectIds,
} from "@/lib/user-session";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";
import { projectService } from "@/services/user/project.service";
import type { SupportedLocale } from "@/types/shared";
import type { ProfileTabId, StudentProfileDto } from "@/types/user/profile";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { ExploreProjectCard } from "../../explore/ExploreProjectCard";
import { ProfileHeaderCard } from "../../profile/shared/ProfileHeaderCard";
import { ProfileTabs } from "../../profile/shared/ProfileTabs";
import { AppNavbar } from "../../shared/AppNavbar";
import { SupporterEditProfileForm } from "../setting/SupporterEditProfileForm";

const LOCALE_STORAGE_KEY = "seeds_locale";
const SUPPORTER_PROFILE_KEY = "seeds_supporter_profile_v2";

const DEFAULT_SUPPORTER_PROFILE: StudentProfileDto = {
  ...STUDENT_PROFILE_MOCK,
  publicId: "usr_supporter_01",
  role: "general",
  displayName: "Preecha W.",
  bio: "Alumni mentor & micro-backer supporting early-stage KMUTT student prototypes in AI, hardware, and creative design.",
  skills: [],
  bannerColor: "#1D6CE2",
  sso: {
    ...STUDENT_PROFILE_MOCK.sso,
    studentId: "",
    faculty: "KMUTT Alumni Network",
    major: "Alumni Mentor & Micro-Backer",
    university: "Bangkok, Thailand",
    universityEmail: "preecha.alumni@gmail.com",
    verifiedAt: "",
  },
};

/**
 * Dedicated Supporter Profile Experience (`src/components/user/supporter/`).
 * Reuses the exact same ProfileTabs (with Backed Projects instead of My Projects)
 * and EditProfileForm (with Skills & Student SSO hidden) as Student Profile.
 */
export function SupporterProfileClient() {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [activeTab, setActiveTab] = useState<ProfileTabId>("my-projects");
  const [projects, setProjects] = useState<CreatedProjectDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const [profile, setProfile] = useState<StudentProfileDto>(
    DEFAULT_SUPPORTER_PROFILE
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "settings") {
        setActiveTab("settings");
      }
      const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "EN" || savedLocale === "TH") {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale.toLowerCase();
      }
      const rawSupporter = window.localStorage.getItem(SUPPORTER_PROFILE_KEY);
      if (rawSupporter) {
        const parsed = JSON.parse(rawSupporter) as Partial<StudentProfileDto>;
        setProfile({ ...DEFAULT_SUPPORTER_PROFILE, ...parsed, role: "general" });
      }
      setWishlistIds(getWishlistProjectIds());
    } catch {
      // Ignore storage errors
    }
    setIsHydrated(true);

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

  const handleToggleLike = async (
    e: React.MouseEvent,
    project: CreatedProjectDto
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = await projectService.toggleProjectLike(project.slug);
    if (updated) {
      setProjects((prev) =>
        prev.map((p) => (p.publicId === updated.publicId ? updated : p))
      );
    }
  };

  const handleRemoveWishlist = (publicId: string) => {
    const next = wishlistIds.filter((id) => id !== publicId);
    setWishlistIds(next);
    saveWishlistProjectIds(next);
  };

  const handleProfileUpdated = (next: StudentProfileDto) => {
    const cleaned: StudentProfileDto = { ...next, role: "general", skills: [] };
    setProfile(cleaned);
    try {
      window.localStorage.setItem(SUPPORTER_PROFILE_KEY, JSON.stringify(cleaned));
    } catch {
      // Ignore storage errors
    }
  };

  const wishlistProjects = useMemo(
    () => projects.filter((p) => wishlistIds.includes(p.publicId)),
    [projects, wishlistIds]
  );

  const backedProjects = useMemo(() => projects.slice(0, 2), [projects]);

  const isTh = locale === "TH";
  const tProfile = PROFILE_TRANSLATIONS[locale];
  const tCreate = CREATE_PROJECT_TRANSLATIONS[locale];

  if (!isHydrated) {
    return (
      <div
        role="status"
        aria-label="Loading Supporter Profile"
        className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
      >
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
          <div className="hidden sm:block w-[98px] shrink-0" />
          <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
          <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
        </div>

        <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-20 space-y-6">
          <Skeleton className="h-[190px] w-full rounded-[24px]" />
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="flex items-start gap-5">
              <Skeleton className="h-[120px] w-[120px] rounded-full shrink-0" />
              <div className="space-y-2.5 pt-2">
                <Skeleton className="h-6 w-48 rounded-[6px]" />
                <Skeleton className="h-4 w-64 rounded-[6px]" />
                <Skeleton className="h-4 w-80 rounded-[6px]" />
              </div>
            </div>
            <Skeleton className="h-[112px] w-full lg:w-[460px] rounded-[24px]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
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
        activeRoute="profile"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={tProfile.nav}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-20">
        {!isHydrated ? (
          <div className="space-y-6">
            <Skeleton className="h-[190px] w-full rounded-[24px]" />
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex items-start gap-5">
                <Skeleton className="h-[120px] w-[120px] rounded-full shrink-0" />
                <div className="space-y-2.5 pt-2">
                  <Skeleton className="h-6 w-48 rounded-[6px]" />
                  <Skeleton className="h-4 w-64 rounded-[6px]" />
                  <Skeleton className="h-4 w-80 rounded-[6px]" />
                </div>
              </div>
              <Skeleton className="h-[112px] w-full lg:w-[460px] rounded-[24px]" />
            </div>
          </div>
        ) : (
        <>
        {/* Exact Student-Style Profile Header adapted for Supporter Role */}
        <ProfileHeaderCard
          profile={profile}
          t={tProfile.header}
          canEditAvatar={activeTab === "settings"}
          onTriggerAvatarUpload={
            activeTab === "settings"
              ? () => fileInputRef.current?.click()
              : undefined
          }
          isUploadingAvatar={isUploadingAvatar}
          roleMode="supporter"
          roleBadgeOverride={isTh ? "ผู้สนับสนุน" : "Supporter"}
          supporterMeta={{
            supporterTypeLabel: isTh ? "ประเภท" : "Type",
            supporterTypeValue:
              profile.sso.studentId ||
              (isTh ? "ศิษย์เก่า / ผู้สนับสนุน" : "Alumni & Supporter"),
            occupationLabel: isTh ? "อาชีพ" : "Occupation",
            occupationValue: profile.sso.major,
            organizationLabel: isTh ? "องค์กร" : "Organization",
            organizationValue: profile.sso.faculty,
            cityLabel: isTh ? "เมือง" : "City",
            cityValue: profile.sso.university,
          }}
          statsOverride={{
            firstValue: "฿1.4K",
            firstLabel: isTh ? "ยอดสนับสนุนรวม" : "Total Contributed",
            secondValue: backedProjects.length,
            secondLabel: isTh ? "โปรเจกต์ที่สนับสนุน" : "Projects Backed",
            thirdValue: wishlistProjects.length,
            thirdLabel: isTh ? "บันทึก / Wishlist" : "Saved / Wishlist",
          }}
        />

        {/* Unified Student-Style Profile Tabs (Backed Projects | Saved / Wishlist | Transactions Log | Settings) */}
        <div className="mt-7 sm:mt-9">
          <ProfileTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            stats={profile.stats}
            labels={tProfile.tabs}
            firstTabLabel={isTh ? "โปรเจกต์ที่สนับสนุน" : "Backed Projects"}
          />
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === "settings" ? (
            <SupporterEditProfileForm
              profile={profile}
              onProfileUpdated={handleProfileUpdated}
              fileInputRef={fileInputRef}
              isUploadingAvatar={isUploadingAvatar}
              onAvatarUploadingChange={setIsUploadingAvatar}
              t={tProfile.editForm}
              locale={locale}
            />
          ) : activeTab === "transactions-log" ? (
            <section className="mt-2 rounded-[24px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-6 py-16 text-center animate-fade-in-slide">
              <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
                {tProfile.placeholderTabs.transactionsTitle}
              </h2>
              <p className="mt-1.5 mx-auto max-w-[460px] text-[14px] text-[var(--color-text-muted)]">
                {tProfile.placeholderTabs.transactionsSubtitle}
              </p>
              <Link
                href="/explore"
                className="mt-5 inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
              >
                {isTh ? "ไปหน้า Explore" : "Explore Projects"}
              </Link>
            </section>
          ) : isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[0, 1, 2].map((idx) => (
                <Skeleton key={idx} className="h-[340px] w-full rounded-[10px]" />
              ))}
            </div>
          ) : (() => {
              const activeList =
                activeTab === "saved-wishlist"
                  ? wishlistProjects
                  : backedProjects;

              if (activeList.length === 0) {
                return (
                  <div className="rounded-[20px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] p-12 text-center">
                    <h2 className="text-[17px] font-medium text-[var(--color-secondary)]">
                      {isTh
                        ? "ยังไม่มีโปรเจกต์ใน Wishlist"
                        : "Your Wishlist is empty"}
                    </h2>
                    <p className="mt-1.5 text-[13.5px] text-[var(--color-text-muted)] max-w-[420px] mx-auto">
                      {isTh
                        ? "กดปุ่ม Wishlist ในหน้าโปรเจกต์ที่สนใจ เพื่อเก็บไว้ติดตามหรือสนับสนุนภายหลัง"
                        : "Save interesting student projects with the Wishlist button to follow or back them later."}
                    </p>
                    <Link
                      href="/explore"
                      className="mt-4 inline-flex items-center justify-center h-[40px] px-5 rounded-[10px] bg-[var(--color-action)] text-[13.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
                    >
                      {isTh ? "ไปหน้า Explore" : "Explore Projects"}
                    </Link>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {activeList.map((project) => (
                    <div key={project.publicId} className="relative group/wrap">
                      <ExploreProjectCard
                        project={project}
                        locale={locale}
                        categoryLabel={tCreate.categories[project.category]}
                        stageLabel={tCreate.step3.stages[project.stage]}
                        onToggleLike={handleToggleLike}
                      />
                      {activeTab === "saved-wishlist" && (
                        <button
                          type="button"
                          onClick={() => handleRemoveWishlist(project.publicId)}
                          aria-label={
                            isTh ? "นำออกจาก Wishlist" : "Remove from Wishlist"
                          }
                          className="absolute top-3 right-3 z-20 inline-flex h-[30px] px-2.5 items-center gap-1 rounded-[7px] bg-black/70 text-[11px] font-medium text-white backdrop-blur-sm opacity-95 hover:bg-[var(--color-status-error)] transition-colors cursor-pointer"
                        >
                          <span>✕</span>
                          <span>{isTh ? "นำออก" : "Remove"}</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}
        </div>
        </>
        )}
      </main>
    </div>
  );
}
