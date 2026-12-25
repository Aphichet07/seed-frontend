import type {
  AdminFundingRequestDto,
  AdminFundingRequestsDto,
  AdminProjectMediaDto,
} from "@/types/admin/funding-requests";
import { MOCK_ADMIN_CATEGORIES, MOCK_ADMIN_GENERATED_AT } from "./shared.mock";

/**
 * Mock data for Funding Requests (`/admin/funding-requests`).
 *
 * The three projects were approved earlier in the dashboard's activity log
 * ("Approved Project") and have since asked to open micro-funding, so the
 * dashboard's "Pending Funding Requests" card shows 3.
 * Images reuse existing public assets as stand-ins for uploaded media.
 * Grandma's Kitchen deliberately keeps a small portrait banner (235×294) to
 * show how the inspector handles portrait / low-res uploads (shown in full,
 * flagged "Low resolution").
 * Admin-only — never import this from the User side.
 */

/** Real pixel sizes of the stand-in assets (what `project_media.width/height` would hold). */
export const MOCK_MEDIA_SIZES: Record<string, [number, number]> = {
  "/assets/admin/mock/collage-app.png": [640, 480],
  "/assets/admin/mock/collage-board.png": [320, 320],
  "/assets/admin/mock/collage-iot.png": [735, 490],
  "/assets/admin/mock/collage-standout.png": [700, 451],
  "/assets/admin/mock/portfolio-boardgame.png": [1200, 900],
  "/assets/admin/mock/portfolio-cat-burger.png": [235, 294],
  "/assets/admin/mock/portfolio-character.png": [1170, 658],
  "/assets/admin/mock/portfolio-wave.png": [1200, 828],
};

/** Stand-in `project_media` image (size looked up in MOCK_MEDIA_SIZES). Also used by Project Approvals. */
export const image = (id: string, url: string, alt: string): AdminProjectMediaDto => ({
  id,
  mediaType: "image",
  url,
  thumbnailUrl: null,
  durationSec: null,
  width: MOCK_MEDIA_SIZES[url]?.[0] ?? null,
  height: MOCK_MEDIA_SIZES[url]?.[1] ?? null,
  alt,
});

/** Stand-in video: poster only, no file (`url` empty). Also used by Project Approvals. */
export const video = (id: string, posterUrl: string, durationSec: number, alt: string): AdminProjectMediaDto => ({
  id,
  mediaType: "video",
  url: "",
  thumbnailUrl: posterUrl,
  durationSec,
  width: 1920,
  height: 1080,
  alt,
});

export const MOCK_ADMIN_FUNDING_REQUESTS_LIST: AdminFundingRequestDto[] = [
  {
    projectPublicId: "5a7e2d90-3c41-4f6b-8e12-7d9c0b1a0011",
    projectSlug: "portable-dengue-larvae-optical-detector",
    title: "Portable Dengue Larvae Optical Detector",
    tagline:
      "A pocket-sized optical counter that spots mosquito larvae in household water jars in under 10 seconds.",
    description:
      "Village health volunteers still count dengue larvae by eye with a flashlight. Our detector clips onto a phone, shines a 850 nm LED through a water sample and uses an on-device model to count larvae. Field tests with 3 sub-district health offices in Nakhon Pathom matched manual counts 94% of the time. Funding covers 20 more units for a 2-month pilot.",
    categorySlug: "science-tech",
    creatorDisplayName: "Pimchanok Saelim",
    creatorEmail: "pimchanok.sae@student.mahidol.ac.th",
    creatorAvatarUrl: "/assets/admin/mock/avatar-nicha.jpg",
    universityNameEn: "Mahidol University",
    universityNameTh: "มหาวิทยาลัยมหิดล",
    universitySlug: "mahidol",
    submittedAt: "2026-12-22T06:10:00.000Z", // 13:10 — 20 min after its credibility approval
    tools: ["ESP32-CAM", "TensorFlow Lite", "KiCad", "3D Printing (PETG)", "Flutter"],
    links: [
      { linkType: "video", url: "https://www.youtube.com/watch?v=Pd4nLv8OpQk" },
      { linkType: "github", url: "https://github.com/pimchanok-s/dengue-larvae-detector" },
      { linkType: "demo", url: "https://larvae-detector.vercel.app" },
    ],
    media: {
      banner: image("med_101", "/assets/admin/mock/collage-iot.png", "Detector prototype on a lab bench"),
      videos: [video("med_102", "/assets/admin/mock/collage-board.png", 134, "Field test walkthrough")],
      gallery: [
        image("med_103", "/assets/admin/mock/collage-board.png", "Circuit board close-up"),
        image("med_104", "/assets/admin/mock/collage-iot.png", "Phone app reading a sample"),
        image("med_105", "/assets/admin/mock/collage-app.png", "Results dashboard"),
        image("med_106", "/assets/admin/mock/collage-standout.png", "Volunteer training session"),
      ],
      galleryLimit: 10,
    },
    funding: {
      roundPublicId: "f1b2c3d4-0000-4000-8000-000000000011",
      targetMinor: 1_200_000,
      currency: "THB",
      closesAt: "2027-01-21T16:59:00.000Z", // 21 Jan 2027, 23:59
      minPledgeMinor: 2_000,
    },
    milestones: [
      {
        id: "ms_111",
        title: "Build 20 pilot units",
        description: "PCB fabrication, LEDs, PETG enclosures and phone clips for 20 detectors.",
        amountMinor: 700_000,
      },
      {
        id: "ms_112",
        title: "Volunteer training kits",
        description: "Printed guides and sample jars for 40 village health volunteers.",
        amountMinor: 300_000,
      },
      {
        id: "ms_113",
        title: "Pilot data & report",
        description: "Travel to 3 sub-districts and an open dataset of larvae counts.",
        amountMinor: 200_000,
      },
    ],
  },
  {
    projectPublicId: "5a7e2d90-3c41-4f6b-8e12-7d9c0b1a0012",
    projectSlug: "isan-silk-pattern-generator",
    title: "Isan Silk Pattern Generator",
    tagline:
      "A generative tool that turns traditional mudmee motifs into loom-ready patterns for village weavers.",
    description:
      "Mudmee ikat patterns are passed down by memory and are disappearing. We digitised 120 motifs with weavers in Chonnabot and built a generator that remixes them into new, loom-ready charts. Funding pays weavers to test-weave 6 generated designs and prints a pattern book they keep.",
    categorySlug: "art-design",
    creatorDisplayName: "Thanawat Kaewmanee",
    creatorEmail: "thanawat.k@kku.ac.th",
    creatorAvatarUrl: "/assets/admin/mock/avatar-kavin.jpg",
    universityNameEn: "Khon Kaen University",
    universityNameTh: "มหาวิทยาลัยขอนแก่น",
    universitySlug: "kku",
    submittedAt: "2026-12-22T03:15:00.000Z", // 10:15
    tools: ["p5.js", "Figma", "Python", "Adobe Illustrator"],
    links: [
      { linkType: "website", url: "https://isan-silk-patterns.vercel.app" },
      { linkType: "figma", url: "https://www.figma.com/design/Is4nS1lK7p/Isan-Silk-Pattern-Generator" },
    ],
    media: {
      banner: image("med_201", "/assets/admin/mock/portfolio-wave.png", "Generated mudmee pattern"),
      videos: [video("med_202", "/assets/admin/mock/portfolio-character.png", 96, "Weaving a generated pattern")],
      gallery: [
        image("med_203", "/assets/admin/mock/portfolio-wave.png", "Pattern variations"),
        image("med_204", "/assets/admin/mock/portfolio-character.png", "Motif library"),
        image("med_205", "/assets/admin/mock/portfolio-boardgame.png", "Loom chart export"),
        image("med_206", "/assets/admin/mock/portfolio-cat-burger.png", "Workshop with weavers"),
      ],
      galleryLimit: 10,
    },
    funding: {
      roundPublicId: "f1b2c3d4-0000-4000-8000-000000000012",
      targetMinor: 600_000,
      currency: "THB",
      closesAt: "2027-01-23T16:59:00.000Z", // 23 Jan 2027, 23:59
      minPledgeMinor: 2_000,
    },
    milestones: [
      {
        id: "ms_211",
        title: "Test-weave 6 designs",
        description: "Silk thread and weaver fees for six generated patterns.",
        amountMinor: 350_000,
      },
      {
        id: "ms_212",
        title: "Print the pattern book",
        description: "50 copies of a bilingual pattern book for the weaving group.",
        amountMinor: 150_000,
      },
      {
        id: "ms_213",
        title: "Community exhibition",
        description: "One-day exhibition at the Chonnabot silk centre.",
        amountMinor: 100_000,
      },
    ],
  },
  {
    projectPublicId: "5a7e2d90-3c41-4f6b-8e12-7d9c0b1a0013",
    projectSlug: "grandmas-kitchen-stop-motion-short",
    title: "Grandma's Kitchen: Stop-Motion Short",
    tagline:
      "A 7-minute clay stop-motion film about three generations cooking one family recipe on the last day before the house is sold.",
    description:
      "Shot frame by frame on a handmade 1:6 kitchen set, the film follows a grandmother teaching her granddaughter to make kaeng som while the family packs up their Thonburi shophouse. 40% of shots are animated; funding finishes the remaining scenes, sound design and festival submissions.",
    categorySlug: "film-animation",
    creatorDisplayName: "Sirinya Phromma",
    creatorEmail: "sirinya.p@student.chula.ac.th",
    creatorAvatarUrl: "/assets/admin/mock/avatar-tae.jpg",
    universityNameEn: "Chulalongkorn University",
    universityNameTh: "จุฬาลงกรณ์มหาวิทยาลัย",
    universitySlug: "chula",
    submittedAt: "2026-12-21T02:00:00.000Z", // yesterday 09:00
    tools: ["Dragonframe", "Sony A7 III", "DaVinci Resolve", "Plasticine & Armatures", "Reaper"],
    links: [
      { linkType: "video", url: "https://vimeo.com/918204551" },
    ],
    media: {
      banner: image("med_301", "/assets/admin/mock/portfolio-cat-burger.png", "Clay kitchen set"),
      videos: [video("med_302", "/assets/admin/mock/portfolio-boardgame.png", 72, "Animation test reel")],
      gallery: [
        image("med_303", "/assets/admin/mock/portfolio-cat-burger.png", "Grandma puppet"),
        image("med_304", "/assets/admin/mock/portfolio-boardgame.png", "Set build"),
        image("med_305", "/assets/admin/mock/portfolio-character.png", "Character sheet"),
        image("med_306", "/assets/admin/mock/portfolio-wave.png", "Storyboard frame"),
      ],
      galleryLimit: 10,
    },
    funding: {
      roundPublicId: "f1b2c3d4-0000-4000-8000-000000000013",
      targetMinor: 800_000,
      currency: "THB",
      closesAt: "2027-02-05T16:59:00.000Z", // 5 Feb 2027, 23:59
      minPledgeMinor: 2_000,
    },
    milestones: [
      {
        id: "ms_311",
        title: "Finish animation",
        description: "Clay, armature repairs and studio lighting for the remaining 60% of shots.",
        amountMinor: 350_000,
      },
      {
        id: "ms_312",
        title: "Sound design & score",
        description: "Foley recording and an original score by a music-faculty student.",
        amountMinor: 250_000,
      },
      {
        id: "ms_313",
        title: "Festival submissions",
        description: "Entry fees for 4 student film festivals and DCP export.",
        amountMinor: 200_000,
      },
    ],
  },
];

export const MOCK_ADMIN_FUNDING_REQUESTS: AdminFundingRequestsDto = {
  generatedAt: MOCK_ADMIN_GENERATED_AT,
  categories: MOCK_ADMIN_CATEGORIES,
  requests: MOCK_ADMIN_FUNDING_REQUESTS_LIST,
};
