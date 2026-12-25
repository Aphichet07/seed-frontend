import type {
  AdminCategoryDto,
  AdminProjectApprovalRequestDto,
  AdminProjectLinkDto,
} from "./project-approvals";

/**
 * Funding Requests DTOs (`/admin/funding-requests`).
 *
 * A funding request = a project that already passed the credibility check
 * and has a `funding_rounds` row in status 'draft', waiting for an admin to
 * open it for micro-funding.
 */

/** `project_media` row (media_type 'image' | 'video'). */
export interface AdminProjectMediaDto {
  /** `project_media.id` */
  id: string;
  mediaType: "image" | "video";
  /** Public URL built from `storage_key`. */
  url: string;
  /** Poster for videos, built from `thumbnail_key`. */
  thumbnailUrl: string | null;
  /** `project_media.duration_sec` (videos only). */
  durationSec: number | null;
  /** `project_media.width` / `height` in px — used to flag off-ratio or low-res uploads. */
  width: number | null;
  height: number | null;
  /** Alt text for screen readers (schema gap: no caption column). */
  alt: string;
}

/**
 * `project_milestones` row.
 * Schema gap: milestones have no budget column, so `amountMinor` (how much of
 * the goal each milestone uses) has nowhere to live yet.
 */
export interface AdminFundingMilestoneDto {
  id: string;
  title: string;
  description: string;
  amountMinor: number;
}

/** Everything the review pane shows for one request. */
export interface AdminFundingRequestDto extends AdminProjectApprovalRequestDto {
  /** `projects.tagline` (≤ 280 chars) */
  tagline: string;
  /** `projects.description` */
  description: string;
  /** Creator's university e-mail (`users.email`). */
  creatorEmail: string;
  /** `users.avatar_url` */
  creatorAvatarUrl: string | null;
  /** `tags.name` via `project_tags`. */
  tools: string[];
  /** `project_links`, in `sort_order` (same shape as Project Approvals). */
  links: AdminProjectLinkDto[];
  media: {
    /** `projects.cover_media_id` */
    banner: AdminProjectMediaDto | null;
    videos: AdminProjectMediaDto[];
    gallery: AdminProjectMediaDto[];
    /** Max gallery images a project may upload (UI rule, not in schema). */
    galleryLimit: number;
  };
  funding: {
    /** `funding_rounds.public_id` */
    roundPublicId: string;
    /** `funding_rounds.target_minor` */
    targetMinor: number;
    /** `funding_rounds.currency` */
    currency: string;
    /** `funding_rounds.closes_at` — the campaign end date the creator chose (ISO-8601). */
    closesAt: string;
    /** Smallest pledge supporters can make. Schema gap: no column yet. */
    minPledgeMinor: number;
  };
  milestones: AdminFundingMilestoneDto[];
}

export interface AdminFundingRequestsDto {
  generatedAt: string;
  categories: AdminCategoryDto[];
  /** Newest first. */
  requests: AdminFundingRequestDto[];
}

/** Why a funding plan was sent back (multi-select in the reject dialog). */
export type AdminFundingRejectionReason =
  | "goal_not_justified"
  | "milestones_unclear"
  | "budget_mismatch"
  | "duration_unrealistic"
  | "ineligible_expenses"
  | "insufficient_evidence"
  | "media_quality";

export const ADMIN_FUNDING_REJECTION_REASONS: AdminFundingRejectionReason[] = [
  "goal_not_justified",
  "milestones_unclear",
  "budget_mismatch",
  "duration_unrealistic",
  "ineligible_expenses",
  "insufficient_evidence",
  "media_quality",
];

/** Max length of the free-text suggestion sent with a rejection. */
export const ADMIN_REJECTION_SUGGESTION_MAX = 500;
