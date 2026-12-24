"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROFILE_TRANSLATIONS } from "@/i18n/user/profile.translations";
import { profileService } from "@/services/user/profile.service";
import { projectService } from "@/services/user/project.service";
import type { SupportedLocale } from "@/types/shared";
import type { ProfileTabId, StudentProfileDto } from "@/types/user/profile";
import type { CreatedProjectDto } from "@/types/user/project-create";
import { AppNavbar } from "../../shared/AppNavbar";
import { ConfirmDeleteModal } from "../projects/detail/ProjectProgressModals";
import { EditProfileForm } from "../setting/EditProfileForm";
import { MyProjectCard } from "./MyProjectCard";
import { ProfileHeaderCard } from "./ProfileHeaderCard";
import { ProfileTabs } from "./ProfileTabs";

interface ProfilePageClientProps {
  initialProfile: StudentProfileDto;
  initialTab?: ProfileTabId;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for /profile and /profile/edit (PS-02).
 * Coordinates ProfileHeaderCard, ProfileTabs, EditProfileForm (in setting/)
 * and MyProjectCard + Delete Confirmation (in projects/).
 */
export function ProfilePageClient({
  initialProfile,
  initialTab = "my-projects",
}: ProfilePageClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [activeTab, setActiveTab] = useState<ProfileTabId>(initialTab);
  const [profile, setProfile] = useState<StudentProfileDto>(initialProfile);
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
        if (!cancelled) setProfile(fresh);
      })
      .catch(() => {
        // Keep initialProfile on transient error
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

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute="profile"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-20">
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
          <EditProfileForm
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
