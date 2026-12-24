/**
 * Account role values matching PostgreSQL `users.role` (`student` | `general`).
 */
export type DbUserRole = "student" | "general";

/**
 * Contact & portfolio links editable by the student creator (Jira PS-02).
 * Note for Backend (SCRUM-63): pending column/table addition to `student_profiles` or `user_links`.
 */
export interface ProfileContactLinksDto {
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  contactEmail: string;
  showContactPublicly: boolean;
}

/**
 * Read-only institutional fields synced from University Microsoft SSO (@kmutt.ac.th).
 * Maps to `student_profiles` + `universities` + `auth_identities`.
 * Acceptance Criteria (PS-02): SSO fields CANNOT be edited by the user.
 */
export interface StudentSsoMetadataDto {
  /** Pending `student_id` column in `student_profiles` (per Jira PS-02 AC) */
  studentId: string;
  /** `users.email` / `auth_identities.provider_email` */
  universityEmail: string;
  /** `student_profiles.faculty` */
  faculty: string;
  /** `student_profiles.major` */
  major: string;
  /** `student_profiles.graduation_year` (smallint 1990–2100) */
  graduationYear: number;
  /** `universities.name_en` / `universities.name_th` */
  university: string;
  /** `student_profiles.verified_at` (ISO timestamp or null) */
  verifiedAt: string | null;
}

export interface ProfileStatsDto {
  totalFundingDisplay: string;
  allProjectsCount: number;
  totalLikesCount: number;
  myProjectsCount: number;
  savedCount: number;
}

/**
 * Full Student Creator Profile DTO aligned with `users` + `student_profiles`.
 * Uses `publicId` (UUID) — never exposes internal bigint `id`.
 */
export interface StudentProfileDto {
  /** `users.public_id` (UUID) */
  publicId: string;
  /** `users.role` ('student' | 'general') */
  role: DbUserRole;
  /** `users.display_name` (1–100 chars) */
  displayName: string;
  /** `users.bio` */
  bio: string;
  /** `users.avatar_url` */
  avatarUrl: string;
  /** Custom profile banner accent hex color (default: #1D6CE2) */
  bannerColor?: string;
  /** Jira PS-02 — pending `skills` column/table in DB */
  skills: string[];
  /** Jira PS-02 — pending contact links column/table in DB */
  contactLinks: ProfileContactLinksDto;
  sso: StudentSsoMetadataDto;
  stats: ProfileStatsDto;
}

/**
 * Editable payload for PATCH /users/me/profile (SCRUM-63).
 * Explicitly excludes SSO-locked fields (`studentId`, `faculty`, `major`, `graduationYear`, `university`).
 */
export interface UpdateStudentProfileRequestDto {
  displayName: string;
  bio: string;
  bannerColor?: string;
  skills: string[];
  contactLinks: ProfileContactLinksDto;
}

/**
 * Response from POST /users/me/avatar (SCRUM-64).
 */
export interface UploadAvatarResponseDto {
  avatarUrl: string;
}

export type ProfileTabId =
  | "my-projects"
  | "saved-wishlist"
  | "transactions-log"
  | "settings";
