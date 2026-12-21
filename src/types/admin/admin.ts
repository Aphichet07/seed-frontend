/**
 * Admin-side DTOs (for Admin Frontend teammate).
 * Align with NestJS AdminModule endpoints in the separate backend repo.
 */

export type ProjectApprovalStatus =
  | "PENDING_ADMIN"
  | "OPEN_FOR_FUNDING"
  | "REVISION_REQUESTED"
  | "REJECTED";

export interface AdminProjectReviewItemDto {
  id: string;
  title: string;
  creatorName: string;
  universityEmail: string;
  status: ProjectApprovalStatus;
  submittedAt: string;
}
