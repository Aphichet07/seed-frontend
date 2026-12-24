import type { AdminCategoryDto, AdminProjectApprovalRequestDto } from "@/types/admin/project-approvals";

/**
 * Records shared by several admin mock screens, so every page tells the same
 * story (e.g. the dashboard's "Pending Credibility Reviews" count equals the
 * number of requests listed on Project Approvals).
 * Admin-only — never import this from the User side.
 */

/** Fixed snapshot time so server and client render identical relative times. */
export const MOCK_ADMIN_GENERATED_AT = "2026-12-22T07:30:00.000Z"; // 14:30 Asia/Bangkok

const KMUTT = {
  universityNameEn: "King Mongkut's University of Technology Thonburi",
  universityNameTh: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี",
  universitySlug: "kmutt",
};

/** `categories` table — official order. */
export const MOCK_ADMIN_CATEGORIES: AdminCategoryDto[] = [
  { slug: "science-tech", nameEn: "Science & Tech", nameTh: "วิทยาศาสตร์และเทคโนโลยี" },
  { slug: "art-design", nameEn: "Art / Design", nameTh: "ศิลปะและการออกแบบ" },
  { slug: "film-animation", nameEn: "Film & Animation", nameTh: "ภาพยนตร์และแอนิเมชัน" },
  { slug: "game-development", nameEn: "Game Development", nameTh: "พัฒนาเกม" },
];

/** Projects waiting for the admin credibility check — newest first. */
export const MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS: AdminProjectApprovalRequestDto[] = [
  {
    projectPublicId: "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0001",
    projectSlug: "smart-hydroponic-nutrient-controller",
    title: "Smart Hydroponic Nutrient Controller (IoT)",
    categorySlug: "science-tech",
    creatorDisplayName: "Pawat Srisuk",
    ...KMUTT,
    submittedAt: "2026-12-22T07:12:00.000Z", // 18 mins ago
  },
  {
    projectPublicId: "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0002",
    projectSlug: "yaowarat-neon-generative-typography",
    title: "Yaowarat Neon: Generative Kinetic Typography",
    categorySlug: "art-design",
    creatorDisplayName: "Nicha Worawong",
    ...KMUTT,
    submittedAt: "2026-12-22T03:30:00.000Z", // 4 hours ago
  },
  {
    projectPublicId: "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0003",
    projectSlug: "night-ferry-across-chao-phraya",
    title: "Night Ferry Across Chao Phraya (Short Film)",
    categorySlug: "film-animation",
    creatorDisplayName: "Nattakit Boonmee",
    ...KMUTT,
    submittedAt: "2026-12-22T01:30:00.000Z", // 6 hours ago
  },
  {
    projectPublicId: "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0004",
    projectSlug: "tuktuk-drift-low-poly-arcade-racer",
    title: "Tuktuk Drift: Low-Poly Bangkok Arcade Racer",
    categorySlug: "game-development",
    creatorDisplayName: "Tanapon Rattanapong",
    ...KMUTT,
    submittedAt: "2026-12-22T00:30:00.000Z", // 7 hours ago
  },
];
