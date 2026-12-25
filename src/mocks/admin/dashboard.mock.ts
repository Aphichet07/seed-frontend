import type {
  AdminDashboardOverviewDto,
  AdminProfileDto,
} from "@/types/admin/dashboard";
import {
  MOCK_ADMIN_CATEGORIES,
  MOCK_ADMIN_GENERATED_AT,
  MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS,
} from "./shared.mock";
import { MOCK_ADMIN_FUNDING_REQUESTS_LIST } from "./funding-requests.mock";
import { MOCK_ADMIN_MODERATION_LOG } from "./logs.mock";

/** How many log entries the dashboard card shows. */
const RECENT_ACTIVITY_COUNT = 12;

/**
 * Mock data for the Admin Dashboard Overview (`/admin`).
 * Content follows the Figma reference; shapes follow database_schema.pdf.
 * Admin-only — never import this from the User side.
 */

export const MOCK_ADMIN_DASHBOARD_OVERVIEW: AdminDashboardOverviewDto = {
  generatedAt: MOCK_ADMIN_GENERATED_AT,

  stats: {
    pendingCredibilityReviews: MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS.length, // 4
    pendingFundingRequests: MOCK_ADMIN_FUNDING_REQUESTS_LIST.length, // 3
    activeCampaigns: 12,
    totalRaisedMinor: 1_240_000, // ฿12,400.00
    currency: "THB",
  },

  // Radar axis order (clockwise from the top) + three counts per category.
  // The pending counts come from the same queues as the stat cards, so the
  // radar always agrees with Project Approvals and Funding Requests.
  categories: (
    [
      ["science-tech", 18],
      ["film-animation", 5],
      ["art-design", 4],
      ["game-development", 6],
    ] as const
  ).map(([slug, projectCount]) => ({
    ...MOCK_ADMIN_CATEGORIES.find((category) => category.slug === slug)!,
    projectCount,
    pendingCredibilityCount: MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS.filter(
      (request) => request.categorySlug === slug
    ).length,
    pendingFundingCount: MOCK_ADMIN_FUNDING_REQUESTS_LIST.filter(
      (request) => request.categorySlug === slug
    ).length,
  })),

  // Dashboard card: the newest entries of the full moderation log (`/admin/log`).
  recentActivity: MOCK_ADMIN_MODERATION_LOG.entries.slice(0, RECENT_ACTIVITY_COUNT),

  // Newest 5 submissions across both queues (credibility + funding).
  priorityQueue: [
    ...MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS.map((request) => ({
      request,
      reviewStage: "credibility" as const,
    })),
    ...MOCK_ADMIN_FUNDING_REQUESTS_LIST.map((request) => ({
      request,
      reviewStage: "funding" as const,
    })),
  ]
    .sort((a, b) => Date.parse(b.request.submittedAt) - Date.parse(a.request.submittedAt))
    .slice(0, 5)
    .map(({ request, reviewStage }) => ({
      projectPublicId: request.projectPublicId,
      projectSlug: request.projectSlug,
      title: request.title,
      creatorDisplayName: request.creatorDisplayName,
      universityNameEn: request.universityNameEn,
      universityNameTh: request.universityNameTh,
      categorySlug: request.categorySlug,
      reviewStage,
      submittedAt: request.submittedAt,
    })),
};

export const MOCK_ADMIN_PROFILE: AdminProfileDto = {
  publicId: "3c9d2f4a-7b1e-4d8a-a0c5-000000000001",
  displayName: "Apichet C.",
  avatarUrl: null,
  title: "Lead Administrator",
};
