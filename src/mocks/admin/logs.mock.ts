import type { AdminModerationLogDto } from "@/types/admin/dashboard";
import { MOCK_ADMIN_GENERATED_AT } from "./shared.mock";

/**
 * Mock moderation log for `/admin/log` (the dashboard's activity card shows
 * its newest entries). Schema gap: there is no audit/moderation log table yet,
 * so entries stay structured (action + codes/amounts) and the UI writes the
 * sentence in the chosen language.
 * `adminDisplayName`: the admin who made the decision (Apichet C. is the
 * signed-in mock admin; Siriporn K. and Thanawat P. are the other admins).
 * Admin-only — never import this from the User side.
 */
export const MOCK_ADMIN_MODERATION_LOG: AdminModerationLogDto = {
  generatedAt: MOCK_ADMIN_GENERATED_AT,
  // Newest first. Times are Asia/Bangkok relative to generatedAt (22 Dec, 14:30).
  entries: [
    {
      id: "act_012",
      action: "approved_funding",
      projectTitle: "The Hollow Warden — Indie Roguelike",
      adminDisplayName: "Apichet C.",
      targetMinor: 1_000_000, // ฿10,000
      currency: "THB",
      occurredAt: "2026-12-22T07:05:00.000Z", // 14:05
    },
    {
      id: "act_011",
      action: "approved_project",
      projectTitle: "Portable Dengue Larvae Optical Detector",
      adminDisplayName: "Siriporn K.",
      occurredAt: "2026-12-22T05:30:00.000Z", // 12:30
    },
    {
      id: "act_010",
      action: "rejected_funding",
      projectTitle: "Mekong Delta Soil Salinity Mapper",
      adminDisplayName: "Thanawat P.",
      reason: "unrealistic_budget",
      occurredAt: "2026-12-22T04:12:00.000Z", // 11:12
    },
    {
      id: "act_009",
      action: "approved_project",
      projectTitle: "Isan Silk Pattern Generator",
      adminDisplayName: "Apichet C.",
      occurredAt: "2026-12-22T02:40:00.000Z", // 09:40
    },
    {
      id: "act_008",
      action: "rejected_project",
      projectTitle: "Campus Parking Spot Finder App",
      adminDisplayName: "Siriporn K.",
      reason: "broken_evidence_link",
      occurredAt: "2026-12-21T09:10:00.000Z", // Yesterday 16:10
    },
    {
      id: "act_007",
      action: "approved_funding",
      projectTitle: "Low-Cost Braille Display for Schools",
      adminDisplayName: "Apichet C.",
      targetMinor: 2_500_000, // ฿25,000
      currency: "THB",
      occurredAt: "2026-12-21T06:25:00.000Z", // Yesterday 13:25
    },
    {
      id: "act_006",
      action: "rejected_project",
      projectTitle: "Songkran Water Fight AR Game",
      adminDisplayName: "Siriporn K.",
      reason: "unverified_university_email",
      occurredAt: "2026-12-21T03:50:00.000Z", // Yesterday 10:50
    },
    {
      id: "act_005",
      action: "approved_project",
      projectTitle: "Grandma's Kitchen: Stop-Motion Short",
      adminDisplayName: "Thanawat P.",
      occurredAt: "2026-12-20T08:15:00.000Z", // 20 Dec
    },
    {
      id: "act_004",
      action: "rejected_project",
      projectTitle: "Bangkok Street Food Photo Series",
      adminDisplayName: "Apichet C.",
      reason: "media_policy_violation",
      occurredAt: "2026-12-20T04:30:00.000Z", // 20 Dec
    },
    {
      id: "act_003",
      action: "approved_funding",
      projectTitle: "Solar-Powered Rice Field Moisture Sensor",
      adminDisplayName: "Siriporn K.",
      targetMinor: 1_500_000, // ฿15,000
      currency: "THB",
      occurredAt: "2026-12-19T07:00:00.000Z", // 19 Dec
    },
    {
      id: "act_002",
      action: "rejected_funding",
      projectTitle: "Pixel Temple Run — Mobile Platformer",
      adminDisplayName: "Apichet C.",
      reason: "duplicate_submission",
      occurredAt: "2026-12-18T10:20:00.000Z", // 18 Dec
    },
    {
      id: "act_001",
      action: "approved_project",
      projectTitle: "Ayutthaya Ruins 3D Photogrammetry Archive",
      adminDisplayName: "Siriporn K.",
      occurredAt: "2026-12-18T03:05:00.000Z", // 18 Dec
    },
    {
      id: "act_000k",
      action: "approved_funding",
      projectTitle: "Chiang Mai Lantern Light-Painting Series",
      adminDisplayName: "Thanawat P.",
      targetMinor: 800_000, // ฿8,000
      currency: "THB",
      occurredAt: "2026-12-17T08:40:00.000Z", // 17 Dec
    },
    {
      id: "act_000j",
      action: "approved_project",
      projectTitle: "Phuket Coral Bleaching Drone Survey",
      adminDisplayName: "Apichet C.",
      occurredAt: "2026-12-17T03:15:00.000Z", // 17 Dec
    },
    {
      id: "act_000i",
      action: "rejected_project",
      projectTitle: "Thai Boxing Rhythm Game",
      adminDisplayName: "Siriporn K.",
      reason: "broken_evidence_link",
      occurredAt: "2026-12-16T09:55:00.000Z", // 16 Dec
    },
    {
      id: "act_000h",
      action: "approved_project",
      projectTitle: "Low-Cost Braille Display for Schools",
      adminDisplayName: "Apichet C.",
      occurredAt: "2026-12-16T04:20:00.000Z", // 16 Dec
    },
    {
      id: "act_000g",
      action: "rejected_funding",
      projectTitle: "Floating Market VR Tour",
      adminDisplayName: "Siriporn K.",
      reason: "unrealistic_budget",
      occurredAt: "2026-12-15T07:35:00.000Z", // 15 Dec
    },
    {
      id: "act_000f",
      action: "approved_funding",
      projectTitle: "Ayutthaya Ruins 3D Photogrammetry Archive",
      adminDisplayName: "Thanawat P.",
      targetMinor: 1_200_000, // ฿12,000
      currency: "THB",
      occurredAt: "2026-12-15T02:50:00.000Z", // 15 Dec
    },
    {
      id: "act_000e",
      action: "rejected_project",
      projectTitle: "Isan Folk Song Remix Album",
      adminDisplayName: "Apichet C.",
      reason: "media_policy_violation",
      occurredAt: "2026-12-12T10:05:00.000Z", // 12 Dec
    },
    {
      id: "act_000d",
      action: "approved_project",
      projectTitle: "Solar-Powered Rice Field Moisture Sensor",
      adminDisplayName: "Siriporn K.",
      occurredAt: "2026-12-12T03:45:00.000Z", // 12 Dec
    },
    {
      id: "act_000c",
      action: "rejected_project",
      projectTitle: "Campus Lost & Found Chatbot",
      adminDisplayName: "Apichet C.",
      reason: "duplicate_submission",
      occurredAt: "2026-12-10T06:30:00.000Z", // 10 Dec
    },
    {
      id: "act_000b",
      action: "approved_project",
      projectTitle: "The Hollow Warden — Indie Roguelike",
      adminDisplayName: "Siriporn K.",
      occurredAt: "2026-12-09T08:10:00.000Z", // 9 Dec
    },
    {
      id: "act_000a",
      action: "rejected_project",
      projectTitle: "Bangkok Air Quality Wearable",
      adminDisplayName: "Thanawat P.",
      reason: "unverified_university_email",
      occurredAt: "2026-12-08T04:25:00.000Z", // 8 Dec
    },
  ],
};
