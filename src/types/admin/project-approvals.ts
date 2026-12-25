import type { AdminCategorySlug } from "./dashboard";
import type { AdminFundingRequestDto } from "./funding-requests";

/**
 * Project Approvals DTOs (`/admin/project-approvals`).
 *
 * The page lists projects waiting for the admin credibility check
 * (student authenticity via `.ac.th`, external evidence links, media rules)
 * before they can be published.
 *
 * Schema gap: `projects.status` is only draft/published/archived — there is
 * no "pending admin review" state yet, so the backend has nothing to filter on.
 */

/** `categories` row (used for the filter chips). */
export interface AdminCategoryDto {
  /** `categories.slug` */
  slug: AdminCategorySlug;
  /** `categories.name_en` */
  nameEn: string;
  /** `categories.name_th` */
  nameTh: string;
}

/** One project waiting in the credibility queue. */
export interface AdminProjectApprovalRequestDto {
  /** `projects.public_id` */
  projectPublicId: string;
  /** `projects.slug` */
  projectSlug: string;
  /** `projects.title` */
  title: string;
  /** `categories.slug` via `projects.category_id` */
  categorySlug: AdminCategorySlug;
  /** `users.display_name` of `projects.created_by` */
  creatorDisplayName: string;
  /** `universities.name_en` */
  universityNameEn: string;
  /** `universities.name_th` */
  universityNameTh: string;
  /**
   * `universities.slug` — shown upper-cased as the short name ("KMUTT").
   * Schema gap: there is no short-name / abbreviation column.
   */
  universitySlug: string;
  /** ISO-8601 timestamp the project entered the queue. */
  submittedAt: string;
}

/** A teammate listed on the request (`project_members`, role 'editor' | 'member'). */
export interface AdminProjectTeammateDto {
  /** `users.display_name` */
  displayName: string;
  /** `users.email` */
  email: string;
}

/**
 * `project_links` row the creator added as evidence. The submit form has three
 * fields: presentation video (`video`), evidence (`github`, `demo` or
 * `website`) and design / prototype (`figma`).
 */
export interface AdminProjectLinkDto {
  /** `project_links.link_type` */
  linkType: "video" | "github" | "demo" | "website" | "figma";
  /** `project_links.url` (http/https) */
  url: string;
}

/** Everything the credibility review pane shows for one request. */
export interface AdminProjectApprovalDetailDto extends AdminProjectApprovalRequestDto {
  /** `projects.tagline` (≤ 280 chars) */
  tagline: string;
  /** `projects.description` */
  description: string;
  /** `tags.name` via `project_tags`. */
  tools: string[];
  /** `project_links`, in `sort_order`. */
  links: AdminProjectLinkDto[];
  /** `project_media` — same shape as on Funding Requests. */
  media: AdminFundingRequestDto["media"];
  creator: {
    /** `users.email` */
    email: string;
    /** `users.avatar_url` */
    avatarUrl: string | null;
    /** `student_profiles.faculty` */
    faculty: string | null;
    /** `student_profiles.graduation_year` — the year of study is derived from it. */
    graduationYear: number | null;
    /** Schema gap: no city column (see Users). */
    city: string | null;
  };
  teammates: AdminProjectTeammateDto[];
}

export interface AdminProjectApprovalsDto {
  /** Server time the snapshot was built; relative times are computed from this. */
  generatedAt: string;
  categories: AdminCategoryDto[];
  /** Newest first. */
  requests: AdminProjectApprovalDetailDto[];
}

/** Why a project failed the credibility check (multi-select in the reject dialog). */
export type AdminProjectRejectionReason =
  | "unverified_university_email"
  | "broken_evidence_link"
  | "insufficient_evidence"
  | "misleading_description"
  | "media_policy_violation"
  | "duplicate_submission";

export const ADMIN_PROJECT_REJECTION_REASONS: AdminProjectRejectionReason[] = [
  "unverified_university_email",
  "broken_evidence_link",
  "insufficient_evidence",
  "misleading_description",
  "media_policy_violation",
  "duplicate_submission",
];

/** Description length the review pane counts against (UI rule; no DB limit). */
export const ADMIN_PROJECT_DESCRIPTION_LIMIT = 500;
