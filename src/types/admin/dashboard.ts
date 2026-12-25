import type { DESIGN_TOKENS } from "@/styles/design-tokens";

/**
 * Admin Dashboard Overview DTOs (`/admin`).
 *
 * Field names mirror the PostgreSQL schema (docs: database_schema.pdf),
 * camelCased the way the NestJS API serialises rows. Money is always kept
 * in minor units (satang) like `funding_rounds.raised_minor`.
 *
 * NOTE: the backend has no admin endpoints yet — these shapes are the
 * contract we expect, and are currently filled by `src/mocks/admin`.
 */

/** The 4 official categories that have a colour in the design-token palette. */
export type AdminOfficialCategorySlug = keyof typeof DESIGN_TOKENS.colors.category;

/**
 * `categories.slug`. Typed as the official four (for autocomplete) but open to
 * any string, because categories live in a DB table and the backend may add
 * more — charts and lists must not break when it does.
 */
export type AdminCategorySlug = AdminOfficialCategorySlug | (string & {});

/** Top KPI row. */
export interface AdminDashboardStatsDto {
  /**
   * Projects waiting for an admin credibility check (evidence + `.ac.th` email).
   * Schema gap: `projects.status` is only draft/published/archived — there is
   * no "pending admin review" state yet (closest: `project_awards.verified_at IS NULL`).
   */
  pendingCredibilityReviews: number;
  /** `funding_rounds` WHERE status = 'draft' (approved project asking to open funding). */
  pendingFundingRequests: number;
  /** `funding_rounds` WHERE status = 'open'. */
  activeCampaigns: number;
  /** SUM(`funding_rounds.raised_minor`) — satang. */
  totalRaisedMinor: number;
  /** `funding_rounds.currency` (char(3)). */
  currency: string;
}

/**
 * `categories` row + per-category counts for the radar chart (three series).
 * The chart draws one axis per item, so the backend may return any number of
 * categories in any order; every count must be a non-negative integer.
 */
export interface AdminCategoryProjectCountDto {
  slug: AdminCategorySlug;
  nameEn: string;
  nameTh: string;
  /** COUNT(projects) submitted in this category. */
  projectCount: number;
  /** Projects in this category waiting for the credibility check (Project Approvals queue). */
  pendingCredibilityCount: number;
  /** Funding plans in this category waiting for review (Funding Requests queue). */
  pendingFundingCount: number;
}

/**
 * Moderation audit log entry.
 * Schema gap: there is no audit/moderation log table yet. Entries are kept
 * structured (action + codes/amounts, no free-text sentences) so the UI can
 * render them in either language.
 */
export type AdminModerationAction =
  | "approved_project"
  | "rejected_project"
  | "approved_funding"
  | "rejected_funding";

/** Why a project or funding plan was sent back. */
export type AdminRejectionReason =
  | "broken_evidence_link"
  | "unverified_university_email"
  | "media_policy_violation"
  | "unrealistic_budget"
  | "duplicate_submission";

interface AdminModerationActivityBase {
  id: string;
  /** `projects.title` */
  projectTitle: string;
  /** `users.display_name` of the admin who made the decision (`users.is_admin`). */
  adminDisplayName: string;
  /** ISO-8601 timestamp. */
  occurredAt: string;
}

export type AdminModerationActivityDto =
  | (AdminModerationActivityBase & { action: "approved_project" })
  | (AdminModerationActivityBase & {
      action: "approved_funding";
      /** `funding_rounds.target_minor` — satang. */
      targetMinor: number;
      /** `funding_rounds.currency` */
      currency: string;
    })
  | (AdminModerationActivityBase & {
      action: "rejected_project" | "rejected_funding";
      reason: AdminRejectionReason;
    });

/** Which approval queue an item sits in. */
export type AdminReviewStage = "credibility" | "funding";

export interface AdminPriorityQueueItemDto {
  /** `projects.public_id` */
  projectPublicId: string;
  /** `projects.slug` */
  projectSlug: string;
  /** `projects.title` */
  title: string;
  /** `users.display_name` of `projects.created_by` */
  creatorDisplayName: string;
  /** `universities.name_en` */
  universityNameEn: string;
  /** `universities.name_th` */
  universityNameTh: string;
  /** `categories.slug` */
  categorySlug: AdminCategorySlug;
  reviewStage: AdminReviewStage;
  /** ISO-8601 timestamp the item entered the queue. */
  submittedAt: string;
}

/** Signed-in admin shown in the sidebar footer. */
export interface AdminProfileDto {
  /** `users.public_id` */
  publicId: string;
  /** `users.display_name` */
  displayName: string;
  /** `users.avatar_url` */
  avatarUrl: string | null;
  /** Schema gap: `users.is_admin` is a boolean — no admin title/level column. */
  title: string;
}

export interface AdminDashboardOverviewDto {
  /** Server time the snapshot was built; relative times are computed from this. */
  generatedAt: string;
  stats: AdminDashboardStatsDto;
  categories: AdminCategoryProjectCountDto[];
  recentActivity: AdminModerationActivityDto[];
  priorityQueue: AdminPriorityQueueItemDto[];
}

/** `/admin/log` — the full moderation log, newest first. */
export interface AdminModerationLogDto {
  /** Server time the snapshot was built; day headings are computed from this. */
  generatedAt: string;
  entries: AdminModerationActivityDto[];
}
