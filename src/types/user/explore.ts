/**
 * Shared DTOs for the SEEDS Explore page.
 * Designed to align with a future NestJS `GET /projects/explore` response.
 */

import type { CreatorDisciplineId } from "@/types/user/landing";

export type ProjectFundingStatus = "funded" | "open" | "closed";

/**
 * One tile in the hero banner collage.
 * `imageUrl` stays null until real artwork is approved; the tile renders a placeholder.
 */
export interface ExploreHeroCollageTileDto {
  id: string;
  imageUrl: string | null;
  alt: string;
}

/**
 * A collage column holds two stacked tiles.
 * `topRatio` is the share of the column height the top tile takes (0–1).
 */
export interface ExploreHeroCollageColumnDto {
  id: string;
  topRatio: number;
  tiles: [ExploreHeroCollageTileDto, ExploreHeroCollageTileDto];
}

export interface ProjectSummaryDto {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnailUrl: string | null;
  disciplineId: CreatorDisciplineId;
  teamName: string;
  fundingStatus: ProjectFundingStatus;
  fundingPercentage: number;
  currentFundingThb: number;
  goalFundingThb: number;
  likesCount: number;
  commentsCount: number;
}

export interface ExplorePageDataDto {
  heroCollage: ExploreHeroCollageColumnDto[];
  totalProjects: number;
  projects: ProjectSummaryDto[];
}
