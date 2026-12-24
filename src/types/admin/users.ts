import type { AdminCategorySlug } from "./dashboard";
import type { AdminCategoryDto } from "./project-approvals";

/**
 * Users & Verification DTOs (`/admin/users`).
 *
 * Built from `users`, `student_profiles` (+ `universities`,
 * `university_sso_configs.email_domain`), `general_profiles`
 * (+ `general_profile_interests`), `projects`, `funding_rounds`,
 * `payments` and `wishlist_items`.
 *
 * Schema gaps (the backend has no admin endpoint yet, so these are proposals):
 * - `city`: no column on `users` or either profile table.
 * - `suspendedAt`: `users.status` has no timestamp of its own (closest: `users.updated_at`).
 * - Student interests: only supporters have an interests table
 *   (`general_profile_interests`).
 */

/** `users.role` */
export type AdminUserRole = "student" | "general";

/** `users.status` */
export type AdminUserStatus = "active" | "suspended";

/** Role filter on the page: everyone or one `users.role`. */
export type AdminUserRoleFilter = "all" | AdminUserRole;

/** `general_profiles.persona` */
export type AdminSupporterPersona =
  | "angel_investor"
  | "mentor"
  | "corporate"
  | "government_officer"
  | "other";

/**
 * Where a project stands, from `projects.status` + its latest `funding_rounds.status`:
 * - `funding_open`   — published, round 'open'
 * - `funding_review` — published, round 'draft' (waiting on Funding Requests)
 * - `pending_review` — waiting on the credibility check (schema gap, see Project Approvals)
 * - `draft`          — `projects.status = 'draft'` (also where rejected projects go back)
 */
export type AdminUserProjectStatus = "funding_open" | "funding_review" | "pending_review" | "draft";

interface AdminUserBaseDto {
  /** `users.public_id` */
  userPublicId: string;
  /** `users.display_name` */
  displayName: string;
  /** `users.email` */
  email: string;
  /** `users.avatar_url` */
  avatarUrl: string | null;
  /** `users.status` */
  status: AdminUserStatus;
  /** `users.last_login_at` */
  lastLoginAt: string | null;
  /** When the account was suspended (schema gap — see above). */
  suspendedAt: string | null;
  /** `users.created_at` */
  createdAt: string;
  /** `users.email_verified_at` (null = not verified) */
  emailVerifiedAt: string | null;
  /** Schema gap — see above. */
  city: string | null;
  /** `categories.slug` the user follows. */
  interestCategorySlugs: AdminCategorySlug[];
}

/** A project the student owns (`projects.created_by`). */
export interface AdminUserOwnedProjectDto {
  projectPublicId: string;
  title: string;
  categorySlug: AdminCategorySlug;
  status: AdminUserProjectStatus;
  /** Sum of succeeded `payments.amount_minor` for the project. */
  raisedMinor: number;
  /** `funding_rounds.target_minor` (null = no funding round yet). */
  targetMinor: number | null;
  currency: string;
}

/** A project the supporter paid into. */
export interface AdminUserBackedProjectDto {
  projectPublicId: string;
  title: string;
  categorySlug: AdminCategorySlug;
  /** Sum of this user's succeeded `payments.amount_minor` for the project. */
  contributedMinor: number;
  currency: string;
}

export interface AdminStudentUserDto extends AdminUserBaseDto {
  role: "student";
  student: {
    /** `universities.name_en` / `name_th` / `slug` */
    universityNameEn: string;
    universityNameTh: string;
    universitySlug: string;
    /** `university_sso_configs.email_domain` (null = university has no SSO / domain on file). */
    universityEmailDomain: string | null;
    /** `student_profiles.faculty` / `major` */
    faculty: string | null;
    major: string | null;
    /** `student_profiles.graduation_year` — the year of study is derived from it. */
    graduationYear: number | null;
    /** `student_profiles.verified_at` */
    verifiedAt: string | null;
  };
  stats: {
    projectsSubmitted: number;
    totalRaisedMinor: number;
    /** Distinct `payments.payer_user_id` across the student's projects. */
    totalBackers: number;
    currency: string;
  };
  projects: AdminUserOwnedProjectDto[];
}

export interface AdminSupporterUserDto extends AdminUserBaseDto {
  role: "general";
  supporter: {
    persona: AdminSupporterPersona;
    /** `general_profiles.company_name` / `job_title` */
    companyName: string | null;
    jobTitle: string | null;
    /** `general_profiles.verified_at` */
    verifiedAt: string | null;
  };
  stats: {
    projectsBacked: number;
    totalContributedMinor: number;
    /** `wishlist_items` rows. */
    savedProjects: number;
    currency: string;
  };
  backedProjects: AdminUserBackedProjectDto[];
}

export type AdminUserDto = AdminStudentUserDto | AdminSupporterUserDto;

export interface AdminUsersDto {
  /** Server time the snapshot was built; relative times are computed from this. */
  generatedAt: string;
  categories: AdminCategoryDto[];
  /** Most recently active first. */
  users: AdminUserDto[];
}
