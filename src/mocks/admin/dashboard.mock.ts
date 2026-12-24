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

  // Radar axis order (clockwise from the top) + COUNT(projects) per category.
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
  })),

  // Newest first. Times are Asia/Bangkok relative to generatedAt (22 Dec, 14:30).
  recentActivity: [
    {
      id: "act_012",
      action: "approved_funding",
      projectTitle: "The Hollow Warden — Indie Roguelike",
      targetMinor: 1_000_000, // ฿10,000
      currency: "THB",
      occurredAt: "2026-12-22T07:05:00.000Z", // 14:05
    },
    {
      id: "act_011",
      action: "approved_project",
      projectTitle: "Portable Dengue Larvae Optical Detector",
      occurredAt: "2026-12-22T05:30:00.000Z", // 12:30
    },
    {
      id: "act_010",
      action: "rejected_funding",
      projectTitle: "Mekong Delta Soil Salinity Mapper",
      reason: "unrealistic_budget",
      occurredAt: "2026-12-22T04:12:00.000Z", // 11:12
    },
    {
      id: "act_009",
      action: "approved_project",
      projectTitle: "Isan Silk Pattern Generator",
      occurredAt: "2026-12-22T02:40:00.000Z", // 09:40
    },
    {
      id: "act_008",
      action: "rejected_project",
      projectTitle: "Campus Parking Spot Finder App",
      reason: "broken_evidence_link",
      occurredAt: "2026-12-21T09:10:00.000Z", // Yesterday 16:10
    },
    {
      id: "act_007",
      action: "approved_funding",
      projectTitle: "Low-Cost Braille Display for Schools",
      targetMinor: 2_500_000, // ฿25,000
      currency: "THB",
      occurredAt: "2026-12-21T06:25:00.000Z", // Yesterday 13:25
    },
    {
      id: "act_006",
      action: "rejected_project",
      projectTitle: "Songkran Water Fight AR Game",
      reason: "unverified_university_email",
      occurredAt: "2026-12-21T03:50:00.000Z", // Yesterday 10:50
    },
    {
      id: "act_005",
      action: "approved_project",
      projectTitle: "Grandma's Kitchen: Stop-Motion Short",
      occurredAt: "2026-12-20T08:15:00.000Z", // 20 Dec
    },
    {
      id: "act_004",
      action: "rejected_project",
      projectTitle: "Bangkok Street Food Photo Series",
      reason: "media_policy_violation",
      occurredAt: "2026-12-20T04:30:00.000Z", // 20 Dec
    },
    {
      id: "act_003",
      action: "approved_funding",
      projectTitle: "Solar-Powered Rice Field Moisture Sensor",
      targetMinor: 1_500_000, // ฿15,000
      currency: "THB",
      occurredAt: "2026-12-19T07:00:00.000Z", // 19 Dec
    },
    {
      id: "act_002",
      action: "rejected_funding",
      projectTitle: "Pixel Temple Run — Mobile Platformer",
      reason: "duplicate_submission",
      occurredAt: "2026-12-18T10:20:00.000Z", // 18 Dec
    },
    {
      id: "act_001",
      action: "approved_project",
      projectTitle: "Ayutthaya Ruins 3D Photogrammetry Archive",
      occurredAt: "2026-12-18T03:05:00.000Z", // 18 Dec
    },
  ],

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
