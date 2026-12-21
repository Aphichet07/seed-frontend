/**
 * Shared DTOs & domain types for the SEEDS Landing Page.
 * Designed to align 1:1 with NestJS REST API response contracts.
 */

export type { NestApiResponse, SupportedLocale } from "@/types/shared";

export type CreatorDisciplineId =
  | "science-tech"
  | "art-design"
  | "film-animation"
  | "game-development";

export type PortfolioTabId =
  | "my-projects"
  | "saved-wishlist"
  | "transactions-log"
  | "settings";

export type MilestoneStatus = "done" | "in-progress" | "upcoming";

export interface ImpactMetricDto {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  highlight?: boolean;
}

export interface CreatorDisciplineDto {
  id: CreatorDisciplineId;
  label: string;
}

export interface CreatorStatsDto {
  totalFundingDisplay: string;
  totalFundingThb: number;
  allProjectsCount: number;
  totalLikesCount: number;
}

export interface VerificationCheckDto {
  id: string;
  title: string;
  subtitle: string;
}

export interface ProjectMilestoneDto {
  id: string;
  title: string;
  subtitle: string;
  targetThb: number;
  status: MilestoneStatus;
}

export interface PortfolioMediaItemDto {
  id: string;
  title: string;
  imageUrl: string;
  alt: string;
  slot: "top-left" | "bottom-left" | "top-right" | "bottom-right";
}

export interface ActiveProjectDto {
  id: string;
  slug: string;
  title: string;
  statusLabel: string;
  thumbnailUrl: string;
  fundingPercentage: number;
  currentFundingThb: number;
  goalFundingThb: number;
  milestones: ProjectMilestoneDto[];
}

export interface ShowcasePortfolioDto {
  disciplineId: CreatorDisciplineId;
  creatorId: string;
  profileHeaderName: string;
  roleBannerTitle: string;
  avatarUrl: string;
  name: string;
  faculty: string;
  major: string;
  city: string;
  verifications: VerificationCheckDto[];
  stats: CreatorStatsDto;
  gallery: PortfolioMediaItemDto[];
  activeProjects: ActiveProjectDto[];
}

export interface HeroPreviewCreatorDto {
  name: string;
  subtitle: string;
  avatarUrl: string;
}

export interface ResearchFeatureBulletDto {
  title: string;
  description: string;
}

export interface ResearchRoleCardDto {
  id: "creators" | "supporters";
  badgeText: string;
  title: string;
  description: string;
  bullets: ResearchFeatureBulletDto[];
  ctaLabel: string;
  ctaHref: string;
  theme: "dark" | "primary";
}

export interface LandingPageDataDto {
  heroPreviewCreator: HeroPreviewCreatorDto;
  impactMetrics: ImpactMetricDto[];
  disciplines: CreatorDisciplineDto[];
  showcasePortfolios: Record<CreatorDisciplineId, ShowcasePortfolioDto>;
  researchCards: ResearchRoleCardDto[];
}
