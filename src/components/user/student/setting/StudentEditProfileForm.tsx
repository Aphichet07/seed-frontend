"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProfileTranslations } from "@/i18n/user/profile.translations";
import { SUGGESTED_SKILLS } from "@/mocks/user/profile.mock";
import { authService } from "@/services/user/auth.service";
import {
  AVATAR_ALLOWED_TYPES,
  AVATAR_MAX_BYTES,
  profileService,
} from "@/services/user/profile.service";
import type { SupportedLocale } from "@/types/shared";
import type {
  ProfileContactLinksDto,
  StudentProfileDto,
} from "@/types/user/profile";

interface EditProfileFormProps {
  profile: StudentProfileDto;
  onProfileUpdated: (next: StudentProfileDto) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  isUploadingAvatar: boolean;
  onAvatarUploadingChange: (loading: boolean) => void;
  t: ProfileTranslations["editForm"];
  hideSkills?: boolean;
  hideSsoSection?: boolean;
  locale?: SupportedLocale;
}

const MAX_DISPLAY_NAME_CHARS = 100; // Matches DB `users.display_name` (1–100 chars)
const MAX_BIO_CHARS = 300;
const MAX_SKILLS = 12;
const DEFAULT_BANNER_COLOR = "#1D6CE2";

const BANNER_COLOR_PRESETS = [
  { name: "SEEDS Blue", hex: "#1D6CE2" },
  { name: "Royal Indigo", hex: "#4F46E5" },
  { name: "Violet Pulse", hex: "#7C3AED" },
  { name: "Ocean Teal", hex: "#0891B2" },
  { name: "Emerald", hex: "#059669" },
  { name: "Amber Gold", hex: "#D97706" },
  { name: "Sunset Orange", hex: "#EA580C" },
  { name: "Crimson Rose", hex: "#E11D48" },
  { name: "Magenta Pink", hex: "#DB2777" },
  { name: "Midnight Slate", hex: "#334155" },
];

function isValidHexColor(value: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(value.trim());
}

function isValidOptionalUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^https?:\/\/.+\..+/i.test(trimmed);
}

/**
 * Edit Profile & Privacy Settings Form (Jira PS-02 / SCRUM-62 & SCRUM-64).
 * - Editable: Profile Photo (JPG/PNG <= 2MB), Display Name, First/Last Name, City, Bio, Skills, Contact Links
 * - Locked (Read-Only): University SSO fields (Student ID, Faculty, Major, Academic Year, University)
 */
export function StudentEditProfileForm({
  profile,
  onProfileUpdated,
  fileInputRef,
  isUploadingAvatar,
  onAvatarUploadingChange,
  t,
  hideSkills = false,
  hideSsoSection = false,
  locale = "EN",
}: EditProfileFormProps) {
  const router = useRouter();
  const skillInputRef = useRef<HTMLInputElement | null>(null);
  const isTh = locale === "TH";

  // Editable portfolio states (aligned with DB `users` + Jira PS-02)
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [bio, setBio] = useState(profile.bio);
  const [supporterType, setSupporterType] = useState(
    profile.sso.studentId ?? ""
  );
  const [organization, setOrganization] = useState(profile.sso.faculty ?? "");
  const [occupation, setOccupation] = useState(profile.sso.major ?? "");
  const [city, setCity] = useState(profile.sso.university ?? "");
  const [bannerColor, setBannerColor] = useState(
    profile.bannerColor ?? DEFAULT_BANNER_COLOR
  );
  const [bannerColorInput, setBannerColorInput] = useState(
    profile.bannerColor ?? DEFAULT_BANNER_COLOR
  );
  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [skillDraft, setSkillDraft] = useState("");
  const [contactLinks, setContactLinks] = useState<ProfileContactLinksDto>(
    profile.contactLinks
  );

  // Feedback & submission states
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [avatarSuccess, setAvatarSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const hasChanges =
    displayName !== profile.displayName ||
    bio !== profile.bio ||
    bannerColor.toLowerCase() !==
      (profile.bannerColor ?? DEFAULT_BANNER_COLOR).toLowerCase() ||
    JSON.stringify(skills) !== JSON.stringify(profile.skills) ||
    JSON.stringify(contactLinks) !== JSON.stringify(profile.contactLinks);

  // Avatar file validation (AC: jpg/png only, max 2MB) + upload
  const handleAvatarFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    // Reset input value so selecting the same file again still triggers onChange
    e.target.value = "";
    if (!file) return;

    setAvatarError(null);
    setAvatarSuccess(null);

    if (
      !AVATAR_ALLOWED_TYPES.includes(
        file.type as (typeof AVATAR_ALLOWED_TYPES)[number]
      )
    ) {
      setAvatarError(t.avatarSection.errorType);
      return;
    }

    if (file.size > AVATAR_MAX_BYTES) {
      const mb = (file.size / (1024 * 1024)).toFixed(2);
      setAvatarError(
        `${t.avatarSection.errorSizePrefix}${mb}${t.avatarSection.errorSizeSuffix}`
      );
      return;
    }

    onAvatarUploadingChange(true);
    try {
      if (hideSsoSection) {
        // Supporter mode: keep Supporter avatar isolated from Student profile cache
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ""));
          reader.onerror = () => reject(new Error("File read failed"));
          reader.readAsDataURL(file);
        });
        onProfileUpdated({ ...profile, avatarUrl: dataUrl });
        setAvatarSuccess(t.avatarSection.uploadedSuccess);
      } else {
        const res = await profileService.uploadAvatar(file);
        onProfileUpdated({ ...profile, avatarUrl: res.avatarUrl });
        setAvatarSuccess(t.avatarSection.uploadedSuccess);
      }
    } catch {
      setAvatarError(t.avatarSection.errorGeneric);
    } finally {
      onAvatarUploadingChange(false);
    }
  };

  const handleAddSkill = (rawValue?: string) => {
    const value = (rawValue ?? skillDraft).trim();
    if (!value) return;
    if (skills.length >= MAX_SKILLS) return;
    if (skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
      setSkillDraft("");
      return;
    }
    setSkills((prev) => [...prev, value]);
    if (!rawValue) setSkillDraft("");
  };

  const handleRemoveSkill = (target: string) => {
    setSkills((prev) => prev.filter((item) => item !== target));
  };

  const handleReset = () => {
    setDisplayName(profile.displayName);
    setBio(profile.bio);
    const savedColor = profile.bannerColor ?? DEFAULT_BANNER_COLOR;
    setBannerColor(savedColor);
    setBannerColorInput(savedColor);
    setSkills(profile.skills);
    setContactLinks(profile.contactLinks);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!displayName.trim()) {
      setFormError(t.actions.errorDisplayNameRequired);
      return;
    }

    if (
      !isValidOptionalUrl(contactLinks.githubUrl) ||
      !isValidOptionalUrl(contactLinks.linkedinUrl) ||
      !isValidOptionalUrl(contactLinks.portfolioUrl)
    ) {
      setFormError(t.actions.errorInvalidUrl);
      return;
    }

    if (
      contactLinks.contactEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactLinks.contactEmail.trim())
    ) {
      setFormError(t.actions.errorInvalidEmail);
      return;
    }

    setIsSaving(true);
    try {
      const nextBannerColor = isValidHexColor(bannerColor)
        ? bannerColor.toUpperCase()
        : DEFAULT_BANNER_COLOR;
      const nextContactLinks = {
        githubUrl: contactLinks.githubUrl.trim(),
        linkedinUrl: contactLinks.linkedinUrl.trim(),
        portfolioUrl: contactLinks.portfolioUrl.trim(),
        contactEmail: contactLinks.contactEmail.trim(),
        showContactPublicly: contactLinks.showContactPublicly,
      };

      if (hideSsoSection) {
        // Supporter mode: save strictly via onProfileUpdated -> Supporter localStorage key
        // so Student profile cache (`seeds_mock_student_profile_v1`) is NEVER overwritten.
        const mergedSupporter: StudentProfileDto = {
          ...profile,
          displayName: displayName.trim(),
          bio: bio.trim(),
          bannerColor: nextBannerColor,
          skills: [],
          contactLinks: nextContactLinks,
          sso: {
            ...profile.sso,
            studentId: supporterType.trim(),
            faculty: organization.trim(),
            major: occupation.trim(),
            university: city.trim(),
          },
        };
        onProfileUpdated(mergedSupporter);
        setFormSuccess(t.actions.savedSuccess);
      } else {
        const updated = await profileService.updateMyProfile({
          displayName: displayName.trim(),
          bio: bio.trim(),
          bannerColor: nextBannerColor,
          skills,
          contactLinks: nextContactLinks,
        });
        onProfileUpdated(updated);
        setFormSuccess(t.actions.savedSuccess);
      }
    } catch {
      setFormError(t.actions.errorSaveFailed);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authService.logout();
      router.push("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] sm:text-[15px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all";

  const lockedInputClass =
    "mt-1.5 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)]/80 bg-[#f4f5f7] px-3.5 pr-9 text-[14px] sm:text-[15px] text-[var(--color-text-muted)] cursor-not-allowed select-none";

  const labelClass =
    "block text-[14px] sm:text-[15px] font-medium text-[var(--color-secondary)]";

  return (
    <section className="mt-7 animate-fade-in-slide">
      {/* Hidden shared file input (triggered from both Header camera button & Upload button) */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleAvatarFileChange}
        className="hidden"
        aria-label={t.avatarSection.uploadButton}
      />

      {/* Section Title Row (Figma 256:168 & 256:190) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] leading-snug">
            {t.heading}
          </h1>
          <p className="mt-0.5 text-[13.5px] sm:text-[15px] font-normal text-[var(--color-text-muted)]">
            {t.subheading}
          </p>
        </div>

        {hasChanges && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-status-pending)]/15 px-3 py-1 text-[12px] font-medium text-[#b86b00] animate-fade-in-slide">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-pending)]" />
            {t.unsavedBadge}
          </span>
        )}
      </div>

      {/* Main Settings Card (Figma 256:145 rounded-[30px]) */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 rounded-[24px] sm:rounded-[30px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 shadow-[0_14px_38px_-24px_rgba(15,23,42,0.14)] space-y-8"
      >
        {/* 1. PROFILE PHOTO UPLOAD (AC: jpg/png <= 2MB) */}
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.avatarSection.title}
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            {t.avatarSection.subtitle}
          </p>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="h-[72px] w-[72px] rounded-full overflow-hidden border border-[var(--color-border-subtle)] bg-neutral-100 shrink-0">
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingAvatar}
                  className="inline-flex items-center gap-2 h-[38px] px-4 rounded-[10px] border border-[var(--color-action)] bg-[var(--color-action)]/8 text-[13.5px] font-medium text-[var(--color-action)] hover:bg-[var(--color-action)] hover:text-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  {isUploadingAvatar
                    ? t.avatarSection.uploadingButton
                    : t.avatarSection.uploadButton}
                </button>

                <span className="text-[12px] text-[var(--color-text-muted)]">
                  {t.avatarSection.requirements}
                </span>
              </div>

              {avatarError && (
                <p
                  role="alert"
                  className="mt-2 text-[12.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                >
                  {avatarError}
                </p>
              )}
              {avatarSuccess && (
                <p
                  role="status"
                  className="mt-2 text-[12.5px] font-medium text-[#008a00] animate-fade-in-slide"
                >
                  {avatarSuccess}
                </p>
              )}
            </div>
          </div>

          {/* Banner Theme Color Customizer (Presets + Color Picker + Hex Code Input + Live Preview) */}
          <div className="mt-6 pt-6 border-t border-[var(--color-border-subtle)]/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[14.5px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]">
                  Profile Banner Color
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                  Pick a recommended accent or enter a custom hex color code for
                  your animated profile banner.
                </p>
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: Balanced 2-Row Presets Grid + Hex Input */}
              <div className="lg:col-span-7 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {BANNER_COLOR_PRESETS.map((preset) => {
                    const isSelected =
                      bannerColor.toLowerCase() === preset.hex.toLowerCase();
                    return (
                      <button
                        key={preset.hex}
                        type="button"
                        title={`${preset.name} (${preset.hex})`}
                        onClick={() => {
                          setBannerColor(preset.hex);
                          setBannerColorInput(preset.hex);
                        }}
                        className={`inline-flex items-center justify-center gap-1.5 h-[34px] px-2.5 rounded-[9px] border text-[11.5px] font-medium transition-all cursor-pointer truncate ${
                          isSelected
                            ? "border-[var(--color-secondary)] bg-black/[0.04] text-[var(--color-secondary)]"
                            : "border-[var(--color-border-subtle)] bg-white text-[var(--color-text-muted)] hover:border-black/35"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full shrink-0 ring-1 ring-black/10"
                          style={{ backgroundColor: preset.hex }}
                        />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Color Picker + Hex Code Input */}
                <div className="flex items-center gap-2.5">
                  <label className="relative flex h-[40px] w-[44px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)] bg-white">
                    <input
                      type="color"
                      value={
                        isValidHexColor(bannerColor)
                          ? bannerColor
                          : DEFAULT_BANNER_COLOR
                      }
                      onChange={(e) => {
                        const next = e.target.value.toUpperCase();
                        setBannerColor(next);
                        setBannerColorInput(next);
                      }}
                      aria-label="Pick custom banner color"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      className="h-6 w-6 rounded-[6px] ring-1 ring-black/15"
                      style={{ backgroundColor: bannerColor }}
                    />
                  </label>

                  <input
                    type="text"
                    maxLength={7}
                    value={bannerColorInput}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setBannerColorInput(raw);
                      const normalized = raw.startsWith("#") ? raw : `#${raw}`;
                      if (isValidHexColor(normalized)) {
                        setBannerColor(normalized.toUpperCase());
                      }
                    }}
                    placeholder="#1D6CE2"
                    aria-label="Custom banner hex color code"
                    className="w-[140px] h-[40px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3 text-[13.5px] font-mono text-[var(--color-secondary)] uppercase focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15"
                  />

                  <span className="text-[12px] text-[var(--color-text-muted)]">
                    Hex code (e.g. #1D6CE2)
                  </span>
                </div>
              </div>

              {/* Right: Live Animated Mini Banner Preview (aligned flush top with 2 preset rows: 76px) */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[14px] bg-[#06080f] w-full h-[76px] flex items-center justify-end px-5 border border-black/10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 animate-profile-banner-wave"
                    style={{
                      backgroundImage: `linear-gradient(110deg, #05060a 0%, ${bannerColor}66 28%, ${bannerColor} 52%, ${bannerColor}55 76%, #05060a 100%)`,
                    }}
                  />
                  <span className="relative z-10 text-[13px] font-semibold text-white tracking-tight">
                    Live Banner Preview
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. EDITABLE PORTFOLIO IDENTITY (DB `users.display_name` 1–100 chars + `users.bio`) */}
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.portfolioSection.title}
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="edit-display-name" className={labelClass}>
                  {t.portfolioSection.displayNameLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <span className="text-[11.5px] text-[var(--color-text-muted)] tabular-nums">
                  {displayName.length}/{MAX_DISPLAY_NAME_CHARS}
                </span>
              </div>
              <input
                id="edit-display-name"
                type="text"
                maxLength={MAX_DISPLAY_NAME_CHARS}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t.portfolioSection.displayNamePlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="edit-bio" className={labelClass}>
                  {t.portfolioSection.bioLabel}
                </label>
                <span className="text-[11.5px] text-[var(--color-text-muted)] tabular-nums">
                  {bio.length}/{MAX_BIO_CHARS}{" "}
                  {t.portfolioSection.charCountSuffix}
                </span>
              </div>
              <textarea
                id="edit-bio"
                rows={3}
                maxLength={MAX_BIO_CHARS}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={t.portfolioSection.bioPlaceholder}
                className="mt-1.5 w-full rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 py-2.5 text-[14px] sm:text-[15px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all resize-none"
              />
            </div>
          </div>
        </div>

        {/* 2.5 SUPPORTER SIGN-UP INFORMATION (Shown only for Supporter role) */}
        {hideSsoSection && (
          <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
            <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
              {isTh ? "ข้อมูลผู้สนับสนุน" : "Supporter Information"}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
              {isTh
                ? "ข้อมูลนี้จะแสดงบนหน้าโปรไฟล์ผู้สนับสนุนของคุณ"
                : "These details appear on your supporter profile header."}
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label htmlFor="edit-supporter-type" className={labelClass}>
                  {isTh
                    ? "ประเภทผู้สนับสนุน (ไม่บังคับ)"
                    : "Supporter Type (Optional)"}
                </label>
                <select
                  id="edit-supporter-type"
                  value={supporterType}
                  onChange={(e) => setSupporterType(e.target.value)}
                  className={inputClass}
                >
                  <option value="">
                    {isTh
                      ? "— ไม่ระบุ / เลือกตามความเหมาะสม —"
                      : "— Select if applicable (Optional) —"}
                  </option>
                  <option value="Angel Investor / Startup Backer">
                    {isTh
                      ? "นักลงทุนอิสระ (Angel Investor)"
                      : "Angel Investor / Startup Backer"}
                  </option>
                  <option value="University Alumni">
                    {isTh ? "ศิษย์เก่ามหาวิทยาลัย" : "University Alumni"}
                  </option>
                  <option value="Industry Mentor / Advisor">
                    {isTh
                      ? "เมนเทอร์ / ที่ปรึกษาในอุตสาหกรรม"
                      : "Industry Mentor / Advisor"}
                  </option>
                  <option value="General Public / Micro-Supporter">
                    {isTh
                      ? "บุคคลทั่วไป / ผู้สนับสนุนรายย่อย"
                      : "General Public / Micro-Supporter"}
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="edit-organization" className={labelClass}>
                  {isTh
                    ? "บริษัท / องค์กร (ไม่บังคับ)"
                    : "Organization / Company (Optional)"}
                </label>
                <input
                  id="edit-organization"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={
                    isTh
                      ? "เช่น TechVenture Thailand"
                      : "e.g. TechVenture Thailand"
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-occupation" className={labelClass}>
                  {isTh ? "อาชีพ" : "Occupation"}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="edit-occupation"
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder={
                    isTh
                      ? "เช่น Product Manager / ผู้ก่อตั้งบริษัท"
                      : "e.g. Product Manager / Founder"
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-city" className={labelClass}>
                  {isTh ? "จังหวัด / เมือง" : "City"}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="edit-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={
                    isTh ? "เช่น กรุงเทพมหานคร" : "e.g. Bangkok, Thailand"
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* 3. SKILLS & TOOLS (Hidden for Supporter role) */}
        {!hideSkills && (
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
                {t.skillsSection.title}
              </h2>
              <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                {t.skillsSection.subtitle}
              </p>
            </div>
            <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
              {skills.length}/{MAX_SKILLS} · {t.skillsSection.maxLimitHint}
            </span>
          </div>

          {/* Add Skill Input Row (Responsive mobile/desktop) */}
          <div className="mt-4 flex flex-col sm:flex-row gap-2.5 max-w-[540px]">
            <input
              ref={skillInputRef}
              type="text"
              value={skillDraft}
              onChange={(e) => setSkillDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              disabled={skills.length >= MAX_SKILLS}
              placeholder={t.skillsSection.inputPlaceholder}
              className="w-full sm:flex-1 h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 text-[14px] text-[var(--color-secondary)] placeholder:text-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all disabled:bg-[#f4f5f7]"
            />
            <button
              type="button"
              onClick={() => handleAddSkill()}
              disabled={!skillDraft.trim() || skills.length >= MAX_SKILLS}
              className="w-full sm:w-auto h-[42px] px-5 rounded-[10px] bg-black/[0.07] border border-black/10 text-[13.5px] font-medium text-[var(--color-secondary)] hover:bg-black/[0.12] transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              + {t.skillsSection.addButton}
            </button>
          </div>

          {/* Active Skills Micro-Tags (matches ProfileHeaderCard style) */}
          <div className="mt-3.5 flex flex-wrap gap-2">
            {skills.length === 0 ? (
              <p className="text-[13px] text-[var(--color-text-muted)]">
                {t.skillsSection.emptyState}
              </p>
            ) : (
              skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#f2f4f8] border border-black/[0.06] pl-2.5 pr-1.5 py-1 text-[12.5px] font-medium text-black/80 animate-fade-in-slide"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="flex h-4 w-4 items-center justify-center rounded-[4px] text-black/45 hover:bg-black/10 hover:text-black transition-colors cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>

          {/* Quick-Add Suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="text-[12px] font-medium text-[var(--color-text-muted)] mr-1">
              {t.skillsSection.suggestedLabel}
            </span>
            {SUGGESTED_SKILLS.filter(
              (item) =>
                !skills.some((s) => s.toLowerCase() === item.toLowerCase())
            )
              .slice(0, 8)
              .map((suggested) => (
                <button
                  key={suggested}
                  type="button"
                  disabled={skills.length >= MAX_SKILLS}
                  onClick={() => handleAddSkill(suggested)}
                  className="rounded-[6px] border border-dashed border-[var(--color-border-subtle)] bg-white px-2.5 py-0.5 text-[12px] text-[var(--color-text-muted)] hover:border-black/40 hover:text-[var(--color-secondary)] transition-colors cursor-pointer disabled:opacity-40"
                >
                  + {suggested}
                </button>
              ))}
          </div>
        </div>
        )}

        {/* 4. CONTACT & PORTFOLIO LINKS */}
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.contactSection.title}
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            {t.contactSection.subtitle}
          </p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label htmlFor="edit-github" className={labelClass}>
                {t.contactSection.githubLabel}
              </label>
              <input
                id="edit-github"
                type="url"
                value={contactLinks.githubUrl}
                onChange={(e) =>
                  setContactLinks((prev) => ({
                    ...prev,
                    githubUrl: e.target.value,
                  }))
                }
                placeholder={t.contactSection.githubPlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="edit-linkedin" className={labelClass}>
                {t.contactSection.linkedinLabel}
              </label>
              <input
                id="edit-linkedin"
                type="url"
                value={contactLinks.linkedinUrl}
                onChange={(e) =>
                  setContactLinks((prev) => ({
                    ...prev,
                    linkedinUrl: e.target.value,
                  }))
                }
                placeholder={t.contactSection.linkedinPlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="edit-portfolio-url" className={labelClass}>
                {t.contactSection.portfolioLabel}
              </label>
              <input
                id="edit-portfolio-url"
                type="url"
                value={contactLinks.portfolioUrl}
                onChange={(e) =>
                  setContactLinks((prev) => ({
                    ...prev,
                    portfolioUrl: e.target.value,
                  }))
                }
                placeholder={t.contactSection.portfolioPlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="edit-contact-email" className={labelClass}>
                {t.contactSection.contactEmailLabel}
              </label>
              <input
                id="edit-contact-email"
                type="email"
                value={contactLinks.contactEmail}
                onChange={(e) =>
                  setContactLinks((prev) => ({
                    ...prev,
                    contactEmail: e.target.value,
                  }))
                }
                placeholder={t.contactSection.contactEmailPlaceholder}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* 5. LOCKED UNIVERSITY SSO FIELDS (Student only — hidden for Supporter role) */}
        {!hideSsoSection && (
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
              {t.ssoSection.title}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-status-success)]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[#008a00]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {t.ssoSection.badge}
            </span>
          </div>

          <p className="mt-1 text-[12.5px] text-[var(--color-text-muted)] leading-relaxed">
            {t.ssoSection.notice}
          </p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                id: "sso-student-id",
                label: t.ssoSection.studentIdLabel,
                value: profile.sso.studentId,
              },
              {
                id: "sso-faculty",
                label: t.ssoSection.facultyLabel,
                value: profile.sso.faculty,
              },
              {
                id: "sso-year",
                label: t.ssoSection.graduationYearLabel,
                value: String(profile.sso.graduationYear ?? 2027),
              },
              {
                id: "sso-major",
                label: t.ssoSection.majorLabel,
                value: profile.sso.major,
              },
              {
                id: "sso-university",
                label: t.ssoSection.universityLabel,
                value: profile.sso.university,
              },
              {
                id: "sso-email",
                label: t.ssoSection.universityEmailLabel,
                value: profile.sso.universityEmail,
              },
            ].map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block text-[14px] font-medium text-[var(--color-text-muted)]"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    id={field.id}
                    type="text"
                    value={field.value}
                    readOnly
                    disabled
                    aria-readonly="true"
                    className={lockedInputClass}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-black/35"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Form Feedback Banners */}
        {formError && (
          <div
            role="alert"
            className="rounded-[12px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/6 px-4 py-3 text-[13.5px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
          >
            {formError}
          </div>
        )}

        {formSuccess && (
          <div
            role="status"
            className="rounded-[12px] border border-[var(--color-status-success)]/35 bg-[var(--color-status-success)]/10 px-4 py-3 text-[13.5px] font-medium text-[#008a00] animate-fade-in-slide"
          >
            {formSuccess}
          </div>
        )}

        {/* Save Changes / Discard Action Bar (Figma 260:235) */}
        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
          {hasChanges && (
            <button
              type="button"
              onClick={handleReset}
              disabled={isSaving}
              className="h-[42px] px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-text-muted)] hover:border-black/35 hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
            >
              {t.actions.resetChanges}
            </button>
          )}

          <button
            type="submit"
            disabled={isSaving || !hasChanges}
            className="btn-shimmer inline-flex items-center justify-center h-[42px] sm:min-w-[203px] px-6 rounded-[10px] bg-[var(--color-action)] text-[15px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? t.actions.saving : t.actions.saveChanges}
          </button>
        </div>
      </form>

      {/* Bottom Log Out Button (aligned directly under Save Changes) */}
      <div className="mt-5 flex justify-end px-5 sm:px-8">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex items-center justify-center h-[40px] w-full sm:w-[203px] rounded-[10px] bg-[var(--color-status-error)]/15 text-[15px] font-medium text-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/25 transition-colors cursor-pointer disabled:opacity-60"
        >
          {t.actions.logout}
        </button>
      </div>
    </section>
  );
}
