"use client";

import type { ProfileTranslations } from "@/i18n/user/profile.translations";
import type { StudentProfileDto } from "@/types/user/profile";

interface ProfileHeaderStatsOverride {
  firstValue: string;
  firstLabel: string;
  secondValue: number;
  secondLabel: string;
  thirdValue: number;
  thirdLabel: string;
}

interface SupporterHeaderMeta {
  supporterTypeLabel: string;
  supporterTypeValue: string;
  occupationLabel: string;
  occupationValue: string;
  organizationLabel: string;
  organizationValue: string;
  cityLabel: string;
  cityValue: string;
}

interface ProfileHeaderCardProps {
  profile: StudentProfileDto;
  t: ProfileTranslations["header"];
  canEditAvatar?: boolean;
  onTriggerAvatarUpload?: () => void;
  isUploadingAvatar: boolean;
  roleMode?: "student" | "supporter";
  roleBadgeOverride?: string;
  statsOverride?: ProfileHeaderStatsOverride;
  supporterMeta?: SupporterHeaderMeta;
}

function hexToRgb(hex?: string): { r: number; g: number; b: number } {
  const clean = (hex ?? "").trim();
  const match = /^#([0-9a-fA-F]{6})$/.exec(clean);
  if (!match) return { r: 29, g: 108, b: 226 }; // Default SEEDS Blue #1D6CE2
  const intVal = parseInt(match[1], 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

/**
 * Student Profile Header Banner + Overlapping Avatar + Identity & Stats Card.
 * Supports custom accent banner colors (`profile.bannerColor`) with ambient wave motion
 * on both Mobile and Desktop.
 */
export function ProfileHeaderCard({
  profile,
  t,
  canEditAvatar = false,
  onTriggerAvatarUpload,
  isUploadingAvatar,
  roleMode = "student",
  roleBadgeOverride,
  statsOverride,
  supporterMeta,
}: ProfileHeaderCardProps) {
  const { r, g, b } = hexToRgb(profile.bannerColor);
  const rgba = (alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha})`;
  const isSupporter = roleMode === "supporter";
  const badgeText = roleBadgeOverride ?? t.roleBadge;
  const displayStats = statsOverride ?? {
    firstValue: profile.stats.totalFundingDisplay,
    firstLabel: t.stats.totalFunding,
    secondValue: profile.stats.allProjectsCount,
    secondLabel: t.stats.allProjects,
    thirdValue: profile.stats.totalLikesCount,
    thirdLabel: t.stats.totalLikes,
  };

  return (
    <section className="w-full animate-fade-in-slide">
      {/* ==================== MOBILE PROFILE HEADER (< sm, clean dark-banner layout) ==================== */}
      <div
        data-dark-surface="true"
        className="sm:hidden relative overflow-hidden rounded-[24px] bg-[#08090c] text-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.4)]"
      >
        {/* Top Atmospheric Motion Gradient Banner fading seamlessly into dark card */}
        <div className="relative h-[120px] w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-profile-banner-wave"
            style={{
              backgroundImage: `linear-gradient(115deg, #06080f 0%, ${rgba(0.38)} 28%, ${rgba(0.95)} 52%, ${rgba(0.45)} 74%, #06080f 100%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-[5%] h-[160px] w-[220px] rounded-full blur-[34px] animate-profile-aurora-a"
            style={{
              background: `radial-gradient(circle, ${rgba(0.92)} 0%, ${rgba(0.45)} 52%, rgba(8,9,12,0) 76%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-[4%] h-[145px] w-[200px] rounded-full blur-[36px] animate-profile-aurora-b"
            style={{
              background: `radial-gradient(circle, ${rgba(0.68)} 0%, ${rgba(0.35)} 52%, rgba(8,9,12,0) 76%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[64px] bg-gradient-to-t from-[#08090c] via-[#08090c]/82 to-transparent"
          />
          {/* Clean Top Meta Row with crisp Thai/EN baseline alignment */}
          <div className="relative z-10 flex items-baseline justify-between gap-2 px-5 pt-5">
            <span className="text-[12px] font-medium leading-[1.35] text-white/90">
              {badgeText}
            </span>
            <span className="text-[11.5px] font-normal leading-[1.35] text-white/65 tabular-nums whitespace-nowrap">
              {isSupporter
                ? profile.sso.faculty
                : `${profile.sso.university} · ${profile.sso.graduationYear ?? 2027}`}
            </span>
          </div>
        </div>

        {/* Lower Profile Body: Left Name + Stats, Right Circular Avatar */}
        <div className="relative z-10 -mt-[30px] px-5 pb-6">
          <div className="flex items-end justify-between gap-3">
            {/* Left: Bold Name + Faculty/Major Subtitle + 3-Col Stats */}
            <div className="min-w-0 flex-1">
              <h1 className="text-[22px] font-semibold tracking-tight text-white leading-[1.25] truncate">
                {profile.displayName}
              </h1>
              <p className="mt-1 text-[12px] leading-[1.35] text-white/65 truncate">
                {profile.sso.faculty} · {profile.sso.major}
              </p>

              {/* Inline 3-Column Stats (Crisp alignment for both EN & TH) */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="min-w-0">
                  <p className="text-[15.5px] font-semibold text-white leading-[1.25] tabular-nums">
                    {displayStats.firstValue}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-[1.35] text-white/55 whitespace-nowrap truncate">
                    {displayStats.firstLabel}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-[15.5px] font-semibold text-white leading-[1.25] tabular-nums">
                    {displayStats.secondValue}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-[1.35] text-white/55 whitespace-nowrap truncate">
                    {displayStats.secondLabel}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-[15.5px] font-semibold text-white leading-[1.25] tabular-nums">
                    {displayStats.thirdValue}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-[1.35] text-white/55 whitespace-nowrap truncate">
                    {displayStats.thirdLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Circular Avatar (Blue + badge only in Settings tab) */}
            <div className="relative shrink-0 mb-0.5">
              {canEditAvatar && onTriggerAvatarUpload ? (
                <button
                  type="button"
                  onClick={onTriggerAvatarUpload}
                  disabled={isUploadingAvatar}
                  aria-label={t.changePhoto}
                  className="relative block h-[80px] w-[80px] rounded-full p-[2px] bg-white/25 cursor-pointer focus:outline-none"
                >
                  <span className="block h-full w-full rounded-full overflow-hidden bg-neutral-900">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      className={`h-full w-full object-cover ${
                        isUploadingAvatar ? "opacity-50" : "opacity-100"
                      }`}
                    />
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[var(--color-action)] text-white ring-2 ring-[#08090c] text-[14px] font-semibold leading-none">
                    +
                  </span>
                </button>
              ) : (
                <div className="relative block h-[80px] w-[80px] rounded-full p-[2px] bg-white/20">
                  <div className="h-full w-full rounded-full overflow-hidden bg-neutral-900">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          {profile.bio && (
            <p className="mt-4 text-[12.5px] text-white/75 leading-relaxed line-clamp-2">
              {profile.bio}
            </p>
          )}

          {/* Skills Micro-Tags */}
          {profile.skills.length > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              {profile.skills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="rounded-[5px] bg-white/[0.08] px-2 py-0.5 text-[11px] font-medium text-white/80"
                >
                  {skill}
                </span>
              ))}
              {profile.skills.length > 5 && (
                <span className="text-[11px] text-white/45">
                  +{profile.skills.length - 5}
                </span>
              )}
            </div>
          )}

          {/* Compact Contact Links */}
          {(profile.contactLinks.githubUrl ||
            profile.contactLinks.linkedinUrl ||
            profile.contactLinks.portfolioUrl ||
            profile.contactLinks.contactEmail) && (
            <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-white/65">
              {profile.contactLinks.githubUrl && (
                <a
                  href={profile.contactLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-white transition-colors"
                >
                  GitHub ↗
                </a>
              )}
              {profile.contactLinks.linkedinUrl && (
                <a
                  href={profile.contactLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-white transition-colors"
                >
                  LinkedIn ↗
                </a>
              )}
              {profile.contactLinks.portfolioUrl && (
                <a
                  href={profile.contactLinks.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-white transition-colors"
                >
                  Portfolio ↗
                </a>
              )}
              {profile.contactLinks.contactEmail && (
                <a
                  href={`mailto:${profile.contactLinks.contactEmail}`}
                  className="font-medium text-white/85 hover:text-white transition-colors truncate max-w-[200px]"
                >
                  {profile.contactLinks.contactEmail}
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ==================== DESKTOP PROFILE HEADER (sm+ unchanged) ==================== */}
      <div className="hidden sm:block">
        {/* Dark-to-Custom-Color Ambient Motion Banner (Desktop) */}
        <div
          data-dark-surface="true"
          className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-black h-[116px] sm:h-[136px] flex items-center justify-end px-6 sm:px-12 shadow-[0_10px_26px_-18px_rgba(15,23,42,0.18)]"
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
        {/* Specular top hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        <div className="relative z-10 text-right">
          <p className="text-[22px] sm:text-[32px] font-semibold tracking-tight text-white leading-tight">
            {badgeText}
          </p>
        </div>
      </div>

      {/* Overlapping Avatar + Identity Grid (Left) & Stats Card (Right aligned flush with banner) */}
      <div className="pl-2 sm:pl-8 lg:pl-14 pr-0">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          {/* Left: Avatar + Student Details */}
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1 min-w-0">
            {/* Overlapping Circular Avatar — Editable ONLY inside Settings tab */}
            <div className="-mt-[54px] sm:-mt-[64px] relative shrink-0">
              {canEditAvatar && onTriggerAvatarUpload ? (
                <button
                  type="button"
                  onClick={onTriggerAvatarUpload}
                  disabled={isUploadingAvatar}
                  title={t.changePhoto}
                  aria-label={t.changePhoto}
                  className="group relative block h-[108px] w-[108px] sm:h-[134px] sm:w-[134px] rounded-full overflow-hidden ring-4 ring-white bg-neutral-100 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.28)] cursor-pointer focus:outline-none focus:ring-[var(--color-action)] disabled:cursor-wait"
                >
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName}
                    className={`h-full w-full object-cover transition-all duration-300 group-hover:scale-105 ${
                      isUploadingAvatar ? "opacity-50" : "opacity-100"
                    }`}
                  />
                  {/* Hover Upload Overlay (Settings tab only) */}
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                      <circle cx="12" cy="13" r="3" />
                    </svg>
                    <span className="text-[11px] font-medium px-2 text-center leading-tight">
                      {t.changePhoto}
                    </span>
                  </span>
                </button>
              ) : (
                <div className="relative block h-[108px] w-[108px] sm:h-[134px] sm:w-[134px] rounded-full overflow-hidden ring-4 ring-white bg-neutral-100 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.28)]">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Identity Details (Student: Academic SSO info | Supporter: Sign-Up info in exact same 2-col grid) */}
            <div className="pt-2 sm:pt-7 flex-1 min-w-0">
              {isSupporter ? (
                <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-x-6 gap-y-1.5 text-[15px] sm:text-[17px]">
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.nameLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {profile.displayName}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {supporterMeta?.supporterTypeLabel ?? "Type"} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {supporterMeta?.supporterTypeValue || "General Supporter"}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {supporterMeta?.occupationLabel ?? "Occupation"} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {supporterMeta?.occupationValue || profile.sso.major}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {supporterMeta?.organizationLabel ?? "Organization"} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {supporterMeta?.organizationValue || profile.sso.faculty}
                    </span>
                  </p>
                  <p className="truncate sm:col-span-2">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {supporterMeta?.cityLabel ?? "City"} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {supporterMeta?.cityValue || profile.sso.university}
                    </span>
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-x-6 gap-y-1.5 text-[15px] sm:text-[17px]">
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.nameLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {profile.displayName}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.graduationYearLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80 tabular-nums">
                      {profile.sso.graduationYear ?? 2027}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.facultyLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {profile.sso.faculty}
                    </span>
                  </p>
                  <p className="truncate">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.majorLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {profile.sso.major}
                    </span>
                  </p>
                  <p className="truncate sm:col-span-2">
                    <span className="font-medium text-[var(--color-secondary)]">
                      {t.universityLabel} :{" "}
                    </span>
                    <span className="font-normal text-black/80">
                      {profile.sso.university}
                    </span>
                  </p>
                </div>
              )}

              {/* Live Bio Preview */}
              {profile.bio && (
                <p className="mt-3 max-w-[620px] text-[13.5px] font-normal leading-relaxed text-[var(--color-text-muted)] line-clamp-2">
                  {profile.bio}
                </p>
              )}

              {/* Live Skills — Clean Minimal Micro-Tags (no heavy blue capsules) */}
              {profile.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {profile.skills.slice(0, 6).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[6px] bg-[#f2f4f8] px-2.5 py-0.5 text-[12px] font-medium text-black/70"
                    >
                      {skill}
                    </span>
                  ))}
                  {profile.skills.length > 6 && (
                    <span className="text-[12px] text-[var(--color-text-muted)]">
                      +{profile.skills.length - 6}
                    </span>
                  )}
                </div>
              )}

              {/* Live Public Contact Links — Clean Icon + Text Links */}
              {(profile.contactLinks.githubUrl ||
                profile.contactLinks.linkedinUrl ||
                profile.contactLinks.portfolioUrl ||
                profile.contactLinks.contactEmail) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[var(--color-text-muted)]">
                  {profile.contactLinks.githubUrl && (
                    <a
                      href={profile.contactLinks.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-action)] transition-colors"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                  )}
                  {profile.contactLinks.linkedinUrl && (
                    <a
                      href={profile.contactLinks.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-action)] transition-colors"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {profile.contactLinks.portfolioUrl && (
                    <a
                      href={profile.contactLinks.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-action)] transition-colors"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      <span>Portfolio</span>
                    </a>
                  )}
                  {profile.contactLinks.contactEmail && (
                    <a
                      href={`mailto:${profile.contactLinks.contactEmail}`}
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--color-action)] transition-colors"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{profile.contactLinks.contactEmail}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Stats Card (fluid width across all desktop viewports) */}
          <div className="lg:mt-7 w-full lg:w-[38%] lg:min-w-[340px] lg:max-w-[490px] shrink-0 rounded-[24px] border border-[var(--color-border-subtle)] bg-white px-5 sm:px-8 py-5 sm:py-6 grid grid-cols-3 gap-3 text-center shadow-[0_10px_28px_-18px_rgba(15,23,42,0.12)]">
            <div>
              <p className="text-[24px] sm:text-[30px] font-medium text-[var(--color-action)] leading-tight tabular-nums">
                {displayStats.firstValue}
              </p>
              <p className="mt-1 text-[12px] sm:text-[14px] font-normal text-[var(--color-text-muted)]">
                {displayStats.firstLabel}
              </p>
            </div>
            <div>
              <p className="text-[24px] sm:text-[30px] font-medium text-[var(--color-secondary)] leading-tight tabular-nums">
                {displayStats.secondValue}
              </p>
              <p className="mt-1 text-[12px] sm:text-[14px] font-normal text-[var(--color-text-muted)]">
                {displayStats.secondLabel}
              </p>
            </div>
            <div>
              <p className="text-[24px] sm:text-[30px] font-medium text-[var(--color-secondary)] leading-tight tabular-nums">
                {displayStats.thirdValue}
              </p>
              <p className="mt-1 text-[12px] sm:text-[14px] font-normal text-[var(--color-text-muted)]">
                {displayStats.thirdLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
