"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/shared/Skeleton";
import { PROFILE_TRANSLATIONS } from "@/i18n/user/profile.translations";
import { profileService } from "@/services/user/profile.service";
import { projectService } from "@/services/user/project.service";
import type { SupportedLocale } from "@/types/shared";
import type { ProfileTabId, StudentProfileDto } from "@/types/user/profile";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { AppNavbar } from "../../shared/AppNavbar";
import { ConfirmDeleteModal } from "../../profile/projects/detail/ProjectProgressModals";
import { ProfileHeaderCard } from "../../profile/shared/ProfileHeaderCard";
import { ProfileTabs } from "../../profile/shared/ProfileTabs";
import { StudentEditProfileForm } from "../setting/StudentEditProfileForm";
import { MyProjectCard } from "./MyProjectCard";

interface StudentProfileClientProps {
  initialProfile: StudentProfileDto;
  initialTab?: ProfileTabId;
  /** True only on legacy `/profile` so it dispatches to `/student/profile` or `/supporter/profile` */
  autoRedirectByRole?: boolean;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Dedicated Student Creator Profile Orchestrator (`src/components/user/student/overview/`).
 * Mirrors `src/components/user/supporter/overview/SupporterProfileClient.tsx`.
 */
export function StudentProfileClient({
  initialProfile,
  initialTab = "my-projects",
}: StudentProfileClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [activeTab, setActiveTab] = useState<ProfileTabId>(initialTab);
  const [profile, setProfile] = useState<StudentProfileDto>(initialProfile);
  const [isHydrated, setIsHydrated] = useState(false);
  const [myCreatedProjects, setMyCreatedProjects] = useState<
    CreatedProjectDto[]
  >([]);
  const [deleteTarget, setDeleteTarget] = useState<CreatedProjectDto | null>(
    null
  );
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "settings") {
        setActiveTab("settings");
      }
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage access errors
    }

    setMyCreatedProjects(projectService.getMyMockProjects());
    let cancelled = false;
    profileService
      .getMyProfile()
      .then((fresh) => {
        if (!cancelled) {
          setProfile(fresh);
          setIsHydrated(true);
        }
      })
      .catch(() => {
        if (!cancelled) setIsHydrated(true);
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
      // Ignore storage access errors
    }
  };

  const t = PROFILE_TRANSLATIONS[locale];
  const isVerifiedStudent =
    profile.role === "student" && Boolean(profile.sso.verifiedAt);

  if (!isHydrated) {
    return (
      <div
        role="status"
        aria-label="Loading Student Profile"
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
        labels={t.nav}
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
        <ProfileHeaderCard
          profile={profile}
          t={t.header}
          canEditAvatar={activeTab === "settings"}
          onTriggerAvatarUpload={
            activeTab === "settings"
              ? () => fileInputRef.current?.click()
              : undefined
          }
          isUploadingAvatar={isUploadingAvatar}
        />

        <div className="mt-7 sm:mt-9">
          <ProfileTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            stats={profile.stats}
            labels={t.tabs}
          />
        </div>

        {activeTab === "settings" ? (
          <StudentEditProfileForm
            profile={profile}
            t={t.editForm}
            onProfileUpdated={setProfile}
            fileInputRef={fileInputRef}
            isUploadingAvatar={isUploadingAvatar}
            onAvatarUploadingChange={setIsUploadingAvatar}
          />
        ) : activeTab === "my-projects" ? (
          <section className="mt-8 space-y-6 animate-fade-in-slide">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)]">
                  {t.placeholderTabs.myProjectsTitle}
                </h2>
                <p className="mt-0.5 text-[13.5px] sm:text-[15px] text-[var(--color-text-muted)]">
                  {t.placeholderTabs.myProjectsSubtitle}
                </p>
              </div>

              {isVerifiedStudent && (
                <Link
                  href="/projects/create"
                  className="inline-flex items-center justify-center gap-1.5 h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] sm:text-[15px] font-medium text-white whitespace-nowrap hover:bg-[var(--color-action-hover)] transition-colors shrink-0"
                >
                  {t.nav.createProject}
                </Link>
              )}
            </div>

            {myCreatedProjects.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {myCreatedProjects.map((proj) => (
                  <MyProjectCard
                    key={proj.publicId}
                    project={proj}
                    locale={locale}
                    onRequestDelete={setDeleteTarget}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-6 py-14 text-center">
                <p className="text-[15px] text-[var(--color-text-muted)]">
                  {t.placeholderTabs.myProjectsSubtitle}
                </p>
                {isVerifiedStudent && (
                  <Link
                    href="/projects/create"
                    className="mt-4 inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
                  >
                    {t.nav.createProject}
                  </Link>
                )}
              </div>
            )}
          </section>
        ) : (
          <section className="mt-8 rounded-[24px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-6 py-16 text-center animate-fade-in-slide">
            <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
              {activeTab === "saved-wishlist"
                ? t.placeholderTabs.savedTitle
                : t.placeholderTabs.transactionsTitle}
            </h2>
            <p className="mt-1.5 mx-auto max-w-[460px] text-[14px] text-[var(--color-text-muted)]">
              {activeTab === "saved-wishlist"
                ? t.placeholderTabs.savedSubtitle
                : t.placeholderTabs.transactionsSubtitle}
            </p>
            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className="mt-5 inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
            >
              {t.placeholderTabs.goToSettings}
            </button>
          </section>
        )}
        </>
        )}
      </main>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title={
          locale === "TH" ? "ยืนยันการลบโปรเจกต์?" : "Delete this project?"
        }
        description={
          deleteTarget
            ? locale === "TH"
              ? `คุณแน่ใจหรือไม่ว่าต้องการลบ "${deleteTarget.title}" ข้อมูลโปรเจกต์และอัปเดตทั้งหมดจะถูกลบออกอย่างถาวร`
              : `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
            : ""
        }
        cancelLabel={locale === "TH" ? "ยกเลิก" : "Cancel"}
        confirmLabel={locale === "TH" ? "ยืนยันการลบ" : "Confirm Delete"}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return;
          projectService.deleteMockProject(deleteTarget.publicId);
          setMyCreatedProjects((prev) =>
            prev.filter((item) => item.publicId !== deleteTarget.publicId)
          );
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
