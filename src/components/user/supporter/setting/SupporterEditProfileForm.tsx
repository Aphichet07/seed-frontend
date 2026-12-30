"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProfileTranslations } from "@/i18n/user/profile.translations";
import { authService } from "@/services/user/auth.service";
import {
  AVATAR_ALLOWED_TYPES,
  AVATAR_MAX_BYTES,
} from "@/services/user/profile.service";
import type { SupportedLocale } from "@/types/shared";
import type {
  ProfileContactLinksDto,
  StudentProfileDto,
} from "@/types/user/profile";

interface SupporterEditProfileFormProps {
  profile: StudentProfileDto;
  onProfileUpdated: (next: StudentProfileDto) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  isUploadingAvatar: boolean;
  onAvatarUploadingChange: (loading: boolean) => void;
  t: ProfileTranslations["editForm"];
  locale: SupportedLocale;
}

const MAX_DISPLAY_NAME_CHARS = 100;
const MAX_BIO_CHARS = 300;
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
 * Dedicated Supporter Profile Settings Form (`src/components/user/supporter/setting/`).
 * Editable: Avatar, Banner Theme Color, Display Name, Bio, Supporter Info
 * (Type, Organization, Occupation, City), and Contact Links.
 * Completely isolated from Student Profile cache & SSO fields.
 */
export function SupporterEditProfileForm({
  profile,
  onProfileUpdated,
  fileInputRef,
  isUploadingAvatar,
  onAvatarUploadingChange,
  t,
  locale,
}: SupporterEditProfileFormProps) {
  const router = useRouter();
  const isTh = locale === "TH";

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
  const [contactLinks, setContactLinks] = useState<ProfileContactLinksDto>(
    profile.contactLinks
  );

  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [avatarSuccess, setAvatarSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const hasChanges =
    displayName !== profile.displayName ||
    bio !== profile.bio ||
    supporterType !== (profile.sso.studentId ?? "") ||
    organization !== (profile.sso.faculty ?? "") ||
    occupation !== (profile.sso.major ?? "") ||
    city !== (profile.sso.university ?? "") ||
    bannerColor.toUpperCase() !==
      (profile.bannerColor ?? DEFAULT_BANNER_COLOR).toUpperCase() ||
    contactLinks.githubUrl !== profile.contactLinks.githubUrl ||
    contactLinks.linkedinUrl !== profile.contactLinks.linkedinUrl ||
    contactLinks.portfolioUrl !== profile.contactLinks.portfolioUrl ||
    contactLinks.contactEmail !== profile.contactLinks.contactEmail;

  const handleAvatarFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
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
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(new Error("File read failed"));
        reader.readAsDataURL(file);
      });
      onProfileUpdated({ ...profile, avatarUrl: dataUrl });
      setAvatarSuccess(t.avatarSection.uploadedSuccess);
    } catch {
      setAvatarError(t.avatarSection.errorGeneric);
    } finally {
      onAvatarUploadingChange(false);
    }
  };

  const handleReset = () => {
    setDisplayName(profile.displayName);
    setBio(profile.bio);
    setSupporterType(profile.sso.studentId ?? "");
    setOrganization(profile.sso.faculty ?? "");
    setOccupation(profile.sso.major ?? "");
    setCity(profile.sso.university ?? "");
    setBannerColor(profile.bannerColor ?? DEFAULT_BANNER_COLOR);
    setBannerColorInput(profile.bannerColor ?? DEFAULT_BANNER_COLOR);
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

      const updatedSupporter: StudentProfileDto = {
        ...profile,
        role: "general",
        displayName: displayName.trim(),
        bio: bio.trim(),
        bannerColor: nextBannerColor,
        skills: [],
        contactLinks: {
          githubUrl: contactLinks.githubUrl.trim(),
          linkedinUrl: contactLinks.linkedinUrl.trim(),
          portfolioUrl: contactLinks.portfolioUrl.trim(),
          contactEmail: contactLinks.contactEmail.trim(),
          showContactPublicly: contactLinks.showContactPublicly,
        },
        sso: {
          ...profile.sso,
          studentId: supporterType.trim(),
          faculty: organization.trim(),
          major: occupation.trim(),
          university: city.trim(),
        },
      };

      onProfileUpdated(updatedSupporter);
      setFormSuccess(t.actions.savedSuccess);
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

  const labelClass =
    "block text-[14px] sm:text-[15px] font-medium text-[var(--color-secondary)]";

  return (
    <section className="mt-7 animate-fade-in-slide">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleAvatarFileChange}
        className="hidden"
        aria-label={t.avatarSection.uploadButton}
      />

      {/* Section Title Row matching Student Settings */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] leading-snug">
            {t.heading}
          </h1>
          <p className="mt-0.5 text-[13.5px] sm:text-[15px] font-normal text-[var(--color-text-muted)]">
            {isTh
              ? "จัดการโปรไฟล์ผู้สนับสนุน แนะนำตัว ข้อมูลองค์กร และช่องทางติดต่อของคุณ"
              : "Manage your supporter profile, bio, organization, and contact links"}
          </p>
        </div>

        {hasChanges && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-status-pending)]/15 px-3 py-1 text-[12px] font-medium text-[#b86b00] animate-fade-in-slide">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-status-pending)]" />
            {t.unsavedBadge}
          </span>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 rounded-[22px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 shadow-[0_12px_34px_-22px_rgba(15,23,42,0.12)] space-y-8"
      >
        {/* 1. PROFILE PHOTO & BANNER THEME */}
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.avatarSection.title}
          </h2>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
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

          {/* Banner Theme Color Customizer */}
          <div className="mt-6 pt-6 border-t border-[var(--color-border-subtle)]/60">
            <div>
              <h3 className="text-[14.5px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]">
                Profile Banner Color
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[var(--color-text-muted)]">
                Pick a recommended accent or enter a custom hex color code for
                your animated profile banner.
              </p>
            </div>

            <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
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

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[14px] bg-[#06080f] w-full h-[76px] flex items-center justify-end px-5 border border-black/10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 animate-profile-banner-wave"
                    style={{
                      backgroundImage: `linear-gradient(115deg, #06080f 0%, ${bannerColor}55 32%, ${bannerColor} 58%, ${bannerColor}66 80%, #06080f 100%)`,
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

        {/* 2. DISPLAY NAME & BIO */}
        <div className="pb-7 border-b border-[var(--color-border-subtle)]/70">
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.portfolioSection.title}
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="sup-display-name" className={labelClass}>
                  {t.portfolioSection.displayNameLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <span className="text-[11.5px] text-[var(--color-text-muted)] tabular-nums">
                  {displayName.length}/{MAX_DISPLAY_NAME_CHARS}
                </span>
              </div>
              <input
                id="sup-display-name"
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
                <label htmlFor="sup-bio" className={labelClass}>
                  {t.portfolioSection.bioLabel}
                </label>
                <span className="text-[11.5px] text-[var(--color-text-muted)] tabular-nums">
                  {bio.length}/{MAX_BIO_CHARS}{" "}
                  {t.portfolioSection.charCountSuffix}
                </span>
              </div>
              <textarea
                id="sup-bio"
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

        {/* 3. SUPPORTER SIGN-UP INFORMATION */}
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
              <label htmlFor="sup-type" className={labelClass}>
                {isTh
                  ? "ประเภทผู้สนับสนุน (ไม่บังคับ)"
                  : "Supporter Type (Optional)"}
              </label>
              <select
                id="sup-type"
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
              <label htmlFor="sup-organization" className={labelClass}>
                {isTh
                  ? "บริษัท / องค์กร (ไม่บังคับ)"
                  : "Organization / Company (Optional)"}
              </label>
              <input
                id="sup-organization"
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
              <label htmlFor="sup-occupation" className={labelClass}>
                {isTh ? "อาชีพ" : "Occupation"}
                <span className="text-[var(--color-status-error)]"> *</span>
              </label>
              <input
                id="sup-occupation"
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
              <label htmlFor="sup-city" className={labelClass}>
                {isTh ? "จังหวัด / เมือง" : "City"}
                <span className="text-[var(--color-status-error)]"> *</span>
              </label>
              <input
                id="sup-city"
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

        {/* 4. CONTACT LINKS */}
        <div>
          <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
            {t.contactSection.title}
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
            {t.contactSection.subtitle}
          </p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label htmlFor="sup-github" className={labelClass}>
                {t.contactSection.githubLabel}
              </label>
              <input
                id="sup-github"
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
              <label htmlFor="sup-linkedin" className={labelClass}>
                {t.contactSection.linkedinLabel}
              </label>
              <input
                id="sup-linkedin"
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
              <label htmlFor="sup-portfolio-url" className={labelClass}>
                {t.contactSection.portfolioLabel}
              </label>
              <input
                id="sup-portfolio-url"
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
              <label htmlFor="sup-contact-email" className={labelClass}>
                {t.contactSection.contactEmailLabel}
              </label>
              <input
                id="sup-contact-email"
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
            className="rounded-[12px] border border-[var(--color-status-success)]/35 bg-[var(--color-status-success)]/8 px-4 py-3 text-[13.5px] font-medium text-[#008a00] animate-fade-in-slide"
          >
            ✓ {formSuccess}
          </div>
        )}

        {/* Save Changes / Discard Action Bar (Exact match with Student Settings) */}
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

      {/* Bottom Log Out Button (aligned directly under Save Changes — exact match with Student) */}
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
