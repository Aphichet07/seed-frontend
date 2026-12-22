/**
 * DTOs for the Create Project flow (/profile/createproject).
 * Aligned with the future NestJS `POST /projects` contract (not implemented in seeds-backend yet).
 */

import type { CreatorDisciplineId } from "@/types/user/landing";

export type CreateProjectStep = 1 | 2 | 3 | 4;

export const PROJECT_HOOK_MAX_LENGTH = 150;

/** Step 1 — Basic Information & Banner */
export interface CreateProjectBasicInfoDraft {
  /** Picked banner file (kept on the client until the upload step is wired to the backend) */
  bannerFile: File | null;
  /** Local object URL for previewing the picked banner */
  bannerPreviewUrl: string | null;
  projectName: string;
  hook: string;
  categoryId: CreatorDisciplineId;
}
