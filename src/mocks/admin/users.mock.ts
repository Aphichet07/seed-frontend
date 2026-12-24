import type { AdminUsersDto, AdminUserDto } from "@/types/admin/users";
import { MOCK_ADMIN_CATEGORIES, MOCK_ADMIN_GENERATED_AT } from "./shared.mock";

/**
 * Mock data for Users & Verification (`/admin/users`).
 *
 * The first four people follow the Figma. The rest tie the page to the other
 * admin mocks: Pawat Srisuk owns the Hydroponic controller waiting on Project
 * Approvals, Pimchanok Saelim the Dengue detector waiting on Funding Requests,
 * and Pawarit's "Campus Parking Spot Finder App" is the one rejected in the
 * dashboard activity log. Monpat's project is renamed from the Figma's
 * Hydroponic controller, because that project is still pending review here.
 * Times are relative to MOCK_ADMIN_GENERATED_AT (22 Dec 2026, 14:30 Bangkok).
 * Admin-only — never import this from the User side.
 */

const KMUTT = {
  universityNameEn: "King Mongkut's University of Technology Thonburi",
  universityNameTh: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี",
  universitySlug: "kmutt",
  universityEmailDomain: "mail.kmutt.ac.th",
};

const NO_STUDENT_STATS = { projectsSubmitted: 0, totalRaisedMinor: 0, totalBackers: 0, currency: "THB" };

const USERS: AdminUserDto[] = [
  {
    userPublicId: "c3d1a2b4-0001-4e5f-8a90-1b2c3d4e0001",
    role: "student",
    displayName: "Thanapol Ananrit",
    email: "thanapol.ana@mail.kmutt.ac.th",
    avatarUrl: null,
    status: "active",
    lastLoginAt: "2026-12-22T07:18:00.000Z", // 12m ago
    suspendedAt: null,
    createdAt: "2026-08-14T02:10:00.000Z",
    emailVerifiedAt: "2026-08-14T02:10:00.000Z",
    city: "Bangkok",
    interestCategorySlugs: ["science-tech"],
    student: {
      ...KMUTT,
      faculty: "Faculty of Science",
      major: "Physics",
      graduationYear: 2028, // Year 3
      verifiedAt: "2026-08-14T02:10:00.000Z",
    },
    stats: { projectsSubmitted: 1, totalRaisedMinor: 375_000, totalBackers: 41, currency: "THB" },
    projects: [
      {
        projectPublicId: "a1b2c3d4-0101-4000-8000-000000000101",
        title: "Low-Cost Braille Display for Schools",
        categorySlug: "science-tech",
        status: "funding_open",
        raisedMinor: 375_000, // ฿3,750
        targetMinor: 2_500_000, // ฿25,000 → 15%
        currency: "THB",
      },
    ],
  },
  {
    userPublicId: "c3d1a2b4-0002-4e5f-8a90-1b2c3d4e0002",
    role: "general",
    displayName: "Apichit Chaiya",
    email: "apichit@gmail.com",
    avatarUrl: null,
    status: "active",
    lastLoginAt: "2026-12-22T07:15:00.000Z", // 15m ago
    suspendedAt: null,
    createdAt: "2026-10-03T11:40:00.000Z",
    emailVerifiedAt: "2026-10-03T11:42:00.000Z",
    city: "Bangkok",
    interestCategorySlugs: ["science-tech", "game-development"],
    supporter: {
      persona: "mentor",
      companyName: "Siam Robotics Co., Ltd.",
      jobTitle: "Senior Hardware Engineer",
      verifiedAt: "2026-10-05T04:00:00.000Z",
    },
    stats: { projectsBacked: 2, totalContributedMinor: 50_000, savedProjects: 4, currency: "THB" },
    backedProjects: [
      {
        projectPublicId: "a1b2c3d4-0301-4000-8000-000000000301",
        title: "Smart Soil Moisture Mesh (IoT)",
        categorySlug: "science-tech",
        contributedMinor: 30_000, // ฿300
        currency: "THB",
      },
      {
        projectPublicId: "a1b2c3d4-0501-4000-8000-000000000501",
        title: "The Hollow Warden — Indie Roguelike",
        categorySlug: "game-development",
        contributedMinor: 20_000, // ฿200
        currency: "THB",
      },
    ],
  },
  {
    userPublicId: "c3d1a2b4-0003-4e5f-8a90-1b2c3d4e0003",
    role: "student",
    displayName: "Monpat Suksawat",
    email: "monpat.suk@mail.kmutt.ac.th",
    avatarUrl: null,
    status: "active",
    lastLoginAt: "2026-12-22T06:48:00.000Z", // 42m ago
    suspendedAt: null,
    createdAt: "2026-09-28T03:00:00.000Z", // Joined Sep 28, 2026
    emailVerifiedAt: "2026-09-28T03:00:00.000Z",
    city: "Bangkok",
    interestCategorySlugs: ["science-tech", "art-design"],
    student: {
      ...KMUTT,
      faculty: "Faculty of Science",
      major: "Applied Computer Science",
      graduationYear: 2027, // Year 4
      verifiedAt: "2026-09-28T03:05:00.000Z",
    },
    stats: { projectsSubmitted: 1, totalRaisedMinor: 120_000, totalBackers: 22, currency: "THB" },
    projects: [
      {
        projectPublicId: "a1b2c3d4-0301-4000-8000-000000000301",
        title: "Smart Soil Moisture Mesh (IoT)",
        categorySlug: "science-tech",
        status: "funding_open",
        raisedMinor: 120_000, // ฿1,200
        targetMinor: 280_000, // ฿2,800 → 43%
        currency: "THB",
      },
    ],
  },
  {
    userPublicId: "c3d1a2b4-0004-4e5f-8a90-1b2c3d4e0004",
    role: "student",
    displayName: "Pawat Srisuk",
    email: "pawat.sri@mail.kmutt.ac.th",
    avatarUrl: null,
    status: "active",
    lastLoginAt: "2026-12-22T06:25:00.000Z", // 1h ago
    suspendedAt: null,
    createdAt: "2026-11-02T08:20:00.000Z",
    emailVerifiedAt: "2026-11-02T08:20:00.000Z",
    city: "Samut Prakan",
    interestCategorySlugs: ["science-tech"],
    student: {
      ...KMUTT,
      faculty: "Faculty of Engineering",
      major: "Computer Engineering",
      graduationYear: 2028, // Year 3
      verifiedAt: "2026-11-02T08:25:00.000Z",
    },
    stats: { ...NO_STUDENT_STATS, projectsSubmitted: 1 },
    projects: [
      {
        projectPublicId: "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0001",
        title: "Smart Hydroponic Nutrient Controller (IoT)",
        categorySlug: "science-tech",
        status: "pending_review",
        raisedMinor: 0,
        targetMinor: null,
        currency: "THB",
      },
    ],
  },
  {
    userPublicId: "c3d1a2b4-0005-4e5f-8a90-1b2c3d4e0005",
    role: "student",
    displayName: "Pimchanok Saelim",
    email: "pimchanok.sae@student.mahidol.ac.th",
    avatarUrl: "/assets/admin/mock/avatar-nicha.jpg",
    status: "active",
    lastLoginAt: "2026-12-22T04:30:00.000Z", // 3h ago
    suspendedAt: null,
    createdAt: "2026-07-21T06:00:00.000Z",
    emailVerifiedAt: "2026-07-21T06:00:00.000Z",
    city: "Nakhon Pathom",
    interestCategorySlugs: ["science-tech"],
    student: {
      universityNameEn: "Mahidol University",
      universityNameTh: "มหาวิทยาลัยมหิดล",
      universitySlug: "mahidol",
      universityEmailDomain: "student.mahidol.ac.th",
      faculty: "Faculty of Medical Technology",
      major: "Medical Technology",
      graduationYear: 2027, // Year 4
      verifiedAt: "2026-07-21T06:10:00.000Z",
    },
    stats: { ...NO_STUDENT_STATS, projectsSubmitted: 1 },
    projects: [
      {
        projectPublicId: "5a7e2d90-3c41-4f6b-8e12-7d9c0b1a0011",
        title: "Portable Dengue Larvae Optical Detector",
        categorySlug: "science-tech",
        status: "funding_review",
        raisedMinor: 0,
        targetMinor: 1_200_000, // ฿12,000
        currency: "THB",
      },
    ],
  },
  {
    userPublicId: "c3d1a2b4-0006-4e5f-8a90-1b2c3d4e0006",
    role: "general",
    displayName: "Kanokwan Meesuk",
    email: "kanokwan.m@outlook.com",
    avatarUrl: null,
    status: "active",
    lastLoginAt: "2026-12-20T05:00:00.000Z", // 2d ago
    suspendedAt: null,
    createdAt: "2026-12-20T04:52:00.000Z",
    emailVerifiedAt: null, // never clicked the verification link
    city: "Chiang Mai",
    interestCategorySlugs: ["film-animation"],
    supporter: { persona: "angel_investor", companyName: null, jobTitle: null, verifiedAt: null },
    stats: { projectsBacked: 0, totalContributedMinor: 0, savedProjects: 1, currency: "THB" },
    backedProjects: [],
  },
  {
    userPublicId: "c3d1a2b4-0007-4e5f-8a90-1b2c3d4e0007",
    role: "student",
    displayName: "Pawarit Sakonnakorn",
    email: "pawarit.sak@mail.kmutt.ac.th",
    avatarUrl: null,
    status: "suspended",
    lastLoginAt: "2026-12-16T03:00:00.000Z",
    suspendedAt: "2026-12-17T07:30:00.000Z", // 5d ago
    createdAt: "2026-09-10T09:15:00.000Z",
    emailVerifiedAt: "2026-09-10T09:15:00.000Z",
    city: "Bangkok",
    interestCategorySlugs: ["science-tech"],
    student: {
      ...KMUTT,
      faculty: "Faculty of Science",
      major: "Computer Science",
      graduationYear: 2028, // Year 3
      verifiedAt: "2026-09-10T09:20:00.000Z",
    },
    stats: { ...NO_STUDENT_STATS, projectsSubmitted: 1 },
    projects: [
      {
        projectPublicId: "a1b2c3d4-0701-4000-8000-000000000701",
        title: "Campus Parking Spot Finder App",
        categorySlug: "science-tech",
        status: "draft", // rejected 21 Dec (broken evidence link) → back to draft
        raisedMinor: 0,
        targetMinor: null,
        currency: "THB",
      },
    ],
  },
];

export const MOCK_ADMIN_USERS: AdminUsersDto = {
  generatedAt: MOCK_ADMIN_GENERATED_AT,
  categories: MOCK_ADMIN_CATEGORIES,
  users: USERS,
};
