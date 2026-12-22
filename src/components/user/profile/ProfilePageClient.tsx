"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROFILE_TRANSLATIONS } from "@/i18n/user/profile.translations";
import { profileService } from "@/services/user/profile.service";
import type { SupportedLocale } from "@/types/shared";
import type { ProfileTabId, StudentProfileDto } from "@/types/user/profile";
import { AppNavbar } from "../app-shell/AppNavbar";
import { EditProfileForm } from "./EditProfileForm";
import { ProfileHeaderCard } from "./ProfileHeaderCard";
import { ProfileTabs } from "./ProfileTabs";

interface ProfilePageClientProps {
  initialProfile: StudentProfileDto;
  initialTab?: ProfileTabId;
}

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * Client orchestrator for /profile and /profile/edit (PS-02).
 * Syncs EN/TH locale, loads persisted/cached student profile,
 * and coordinates live avatar + form updates with the Profile Header.
 */
export function ProfilePageClient({
  initialProfile,
  initialTab = "settings",
}: ProfilePageClientProps) {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [activeTab, setActiveTab] = useState<ProfileTabId>(initialTab);
  const [profile, setProfile] = useState<StudentProfileDto>(initialProfile);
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

    // Hydrate any locally saved mock edits or cached live profile on client mount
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

  const handleTriggerAvatarUpload = () => {
    if (activeTab !== "settings") {
      setActiveTab("settings");
      window.setTimeout(() => {
        fileInputRef.current?.click();
      }, 60);
      return;
    }
    fileInputRef.current?.click();
  };

  const t = PROFILE_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)] overflow-x-clip">
      <AppNavbar
        activeRoute="profile"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Top Banner + Avatar + Student Info + Stats Card */}
        <ProfileHeaderCard
          profile={profile}
          t={t.header}
          onTriggerAvatarUpload={handleTriggerAvatarUpload}
          isUploadingAvatar={isUploadingAvatar}
        />

        {/* Profile Section Tabs */}
        <ProfileTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          stats={profile.stats}
          labels={t.tabs}
          action={
            <Link
              href="/profile/createproject"
              className="inline-flex items-center justify-center gap-1.5 h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] sm:text-[15px] font-medium text-white whitespace-nowrap hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
            >
              <span aria-hidden="true" className="text-[18px] leading-none">+</span>
              {t.createProjectButton}
            </Link>
          }
        />

        {/* Active Tab Content */}
        {activeTab === "settings" ? (
          <EditProfileForm
            key={profile.publicId}
            profile={profile}
            onProfileUpdated={setProfile}
            fileInputRef={fileInputRef}
            isUploadingAvatar={isUploadingAvatar}
            onAvatarUploadingChange={setIsUploadingAvatar}
            t={t.editForm}
          />
        ) : (
          <section className="mt-8 rounded-[24px] border border-dashed border-[var(--color-border-subtle)] bg-[#fafbfd] px-6 py-16 text-center animate-fade-in-slide">
            <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
              {activeTab === "my-projects"
                ? t.placeholderTabs.myProjectsTitle
                : activeTab === "saved-wishlist"
                  ? t.placeholderTabs.savedTitle
                  : t.placeholderTabs.transactionsTitle}
            </h2>
            <p className="mt-1.5 mx-auto max-w-[460px] text-[14px] text-[var(--color-text-muted)]">
              {activeTab === "my-projects"
                ? t.placeholderTabs.myProjectsSubtitle
                : activeTab === "saved-wishlist"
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
    </div>
  );
}
