import type { CreatorDisciplineId } from "@/types/user/landing";

/**
 * Matches DB `projects.stage` enum.
 */
export type ProjectStage =
  | "idea"
  | "prototype"
  | "mvp"
  | "early_traction"
  | "growth";

export interface ProjectMediaItemDto {
  id: string;
  fileName: string;
  mimeType: "image/jpeg" | "image/png";
  dataUrl: string;
  width: number;
  height: number;
  originalSizeBytes: number;
  resizedSizeBytes: number;
  wasResized: boolean;
  isCover: boolean;
}

export interface ProjectTeammateInviteDto {
  email: string;
  position: string;
  name?: string;
  status?: "approved" | "pending";
}

export interface ProjectSprintDto {
  id: string;
  title: string;
  targetDate: string;
  deliverable: string;
  budgetThb: number | null;
  status: "planned" | "in_progress" | "completed";
}

export interface ProjectProgressUpdateDto {
  id: string;
  sprintId: string | null;
  sprintTitle: string | null;
  title: string;
  summary: string;
  images: ProjectMediaItemDto[];
  authorName: string;
  createdAt: string;
}

/**
 * Payload for creating or editing a student project (Jira PS-03 + PS-13).
 * Aligned with DB tables: `projects`, `project_media`, `project_links`, `tags`, `funding_rounds`, `project_milestones`.
 */
export interface CreateProjectRequestDto {
  /** Required (PS-03) — DB `projects.title` (1–150 chars) */
  title: string;
  /** Required (PS-03) — DB `projects.tagline` (max 200 chars per PS-03 AC) */
  tagline: string;
  /** Required (PS-03) — DB `projects.category_id` */
  category: CreatorDisciplineId;
  /** PS-03 — Student academic year & faculty */
  academicYear: string;
  faculty: string;
  /** Step 2 — PS-13 gallery images (1–10 JPG/PNG <= 5MB, auto-resized) */
  media: ProjectMediaItemDto[];
  coverMediaId: string | null;
  videoUrl: string;
  githubUrl: string;
  figmaUrl: string;
  description: string;
  tags: string[];
  /** Step 3 — Teammates, Funding Plan & Sprint Plan */
  stage: ProjectStage;
  /** Explicit flag so Admin & Explore can separate Micro-Funding vs Showcase-only projects */
  isFundingEnabled?: boolean;
  fundingGoalThb: number | null;
  fundingDeadline: string;
  teamName?: string;
  teammates: ProjectTeammateInviteDto[];
  sprints: ProjectSprintDto[];
}

export interface ProjectCommentDto {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreatedProjectDto extends CreateProjectRequestDto {
  publicId: string;
  slug: string;
  status: "draft" | "pending_approval" | "published";
  creatorName: string;
  university: string;
  createdAt: string;
  updatedAt?: string;
  likesCount?: number;
  commentsCount?: number;
  isLikedByMe?: boolean;
  comments?: ProjectCommentDto[];
  progressUpdates?: ProjectProgressUpdateDto[];
}
