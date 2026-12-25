import type {
  AdminProjectApprovalDetailDto,
  AdminProjectApprovalsDto,
} from "@/types/admin/project-approvals";
import { image as mockImage, video as mockVideo } from "./funding-requests.mock";
import {
  MOCK_ADMIN_CATEGORIES,
  MOCK_ADMIN_GENERATED_AT,
  MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS,
} from "./shared.mock";

/**
 * Mock data for Project Approvals (`/admin/project-approvals`).
 * Same requests as the dashboard's Priority Action Queue and the same count as
 * its "Pending Credibility Reviews" card (see shared.mock.ts); this file only
 * adds what the review pane shows. Yaowarat Neon follows the Figma.
 * Pawat Srisuk matches his profile on the Users page.
 * Admin-only — never import this from the User side.
 */

type ApprovalDetail = Omit<
  AdminProjectApprovalDetailDto,
  keyof (typeof MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS)[number]
>;

const DETAILS: Record<string, ApprovalDetail> = {
  // Smart Hydroponic Nutrient Controller (IoT) — Pawat Srisuk
  "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0001": {
    tagline:
      "A low-cost ESP32 controller that keeps hydroponic nutrient levels right for small urban farms.",
    description:
      "The controller reads EC, pH and water temperature every 30 seconds and doses nutrient A/B and pH-down automatically, so a family-sized hydroponic rack stays healthy without daily manual testing. A LINE notification warns the grower when a tank runs low. We have run a prototype on the KMUTT rooftop garden for six weeks and logged a 22% faster lettuce harvest compared with hand dosing.",
    tools: ["ESP32", "C++", "Arduino IDE", "Node-RED", "Fusion 360"],
    links: [
      { linkType: "video", url: "https://www.youtube.com/watch?v=hYd8oNc4TrQ" },
      { linkType: "github", url: "https://github.com/pawat-srisuk/hydro-nutrient-controller" },
      { linkType: "figma", url: "https://www.figma.com/design/H7dRq2LmP0/Hydro-Controller-App" },
    ],
    media: {
      banner: mockImage("med_a101", "/assets/admin/mock/collage-iot.png", "Controller mounted on a hydroponic rack"),
      videos: [mockVideo("med_a102", "/assets/admin/mock/collage-board.png", 88, "Dosing demo")],
      gallery: [
        mockImage("med_a103", "/assets/admin/mock/collage-board.png", "Sensor board"),
        mockImage("med_a104", "/assets/admin/mock/collage-app.png", "Dashboard on a phone"),
      ],
      galleryLimit: 10,
    },
    creator: {
      email: "pawat.sri@mail.kmutt.ac.th",
      avatarUrl: null,
      faculty: "Faculty of Engineering",
      graduationYear: 2028,
      city: "Samut Prakan",
    },
    teammates: [{ displayName: "Krit P.", email: "krit.p@mail.kmutt.ac.th" }],
  },

  // Yaowarat Neon — Nicha Worawong (Figma)
  "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0002": {
    tagline:
      "Interactive real-time projection mapping installation preserving disappearing hand-painted Bangkok Chinatown neon signage.",
    description:
      "Yaowarat Neon is an interactive generative art installation that archives 42 historic Thai-Chinese neon signs from Bangkok's Chinatown before urban redevelopment erases them. Using TouchDesigner, custom GLSL shaders, and depth sensors, passersby physically ripple and remix glowing kinetic letterforms accompanied by ambient street-food market soundscapes.",
    tools: ["TouchDesigner", "p5.js", "GLSL Shaders", "Figma", "Glyphs 3", "Kinect Azure"],
    links: [
      { linkType: "video", url: "https://vimeo.com/912450387" },
      { linkType: "website", url: "https://yaowarat-neon.vercel.app" },
      { linkType: "figma", url: "https://www.figma.com/design/Yw9nE0nT4p/Yaowarat-Neon-Typeface" },
    ],
    media: {
      banner: mockImage("med_a201", "/assets/admin/mock/portfolio-wave.png", "Projection of kinetic neon type"),
      videos: [mockVideo("med_a202", "/assets/admin/mock/portfolio-character.png", 105, "Installation walkthrough")],
      gallery: [
        mockImage("med_a203", "/assets/admin/mock/portfolio-wave.png", "Shader tests"),
        mockImage("med_a204", "/assets/admin/mock/portfolio-character.png", "Letterform study"),
        mockImage("med_a205", "/assets/admin/mock/collage-standout.png", "Sign archive"),
        mockImage("med_a206", "/assets/admin/mock/portfolio-boardgame.png", "Venue mock-up"),
      ],
      galleryLimit: 10,
    },
    creator: {
      email: "nicha.wora@mail.kmutt.ac.th",
      avatarUrl: null,
      faculty: "School of Architecture and Design (SoA+D)",
      graduationYear: 2027,
      city: "Bangkok",
    },
    teammates: [
      { displayName: "Pimchanok R.", email: "pimchanok.r@mail.kmutt.ac.th" },
      { displayName: "Chanon S.", email: "chanon.s@mail.kmutt.ac.th" },
    ],
  },

  // Night Ferry Across Chao Phraya — Nattakit Boonmee
  "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0003": {
    tagline: "A 12-minute short film following the last night ferry crew on the Chao Phraya River.",
    description:
      "Shot over twelve nights on the Tha Tien – Wat Arun crossing, the film follows a deckhand in his final week before the route closes. We filmed on a Sony FX3 with natural river light only and recorded real ferry sound for the score. The rough cut is finished; we are submitting the trailer, two stills and the production log as evidence.",
    tools: ["Sony FX3", "DaVinci Resolve", "Adobe Audition", "Frame.io"],
    links: [
      { linkType: "video", url: "https://vimeo.com/905512334" },
    ],
    media: {
      banner: mockImage("med_a301", "/assets/admin/mock/portfolio-character.png", "Ferry deck at night"),
      videos: [mockVideo("med_a302", "/assets/admin/mock/portfolio-character.png", 74, "Trailer")],
      gallery: [mockImage("med_a303", "/assets/admin/mock/portfolio-boardgame.png", "Production still")],
      galleryLimit: 10,
    },
    creator: {
      email: "nattakit.boo@mail.kmutt.ac.th",
      avatarUrl: null,
      faculty: "School of Architecture and Design (SoA+D)",
      graduationYear: 2028,
      city: "Bangkok",
    },
    teammates: [],
  },

  // Tuktuk Drift — Tanapon Rattanapong
  "8f0b6c1e-1a52-4c2e-9d0a-2f6b3a1c0004": {
    tagline: "A low-poly arcade racer through Bangkok's sois, built in Unity by a three-person student team.",
    description:
      "Tuktuk Drift is a 3–5 minute arcade racer: drift through Yaowarat, Khao San and Sukhumvit sois, pick up passengers and beat the rain. The vertical slice has one full district, online leaderboards and controller support. We are asking reviewers to check our Itch.io build link and the playtest survey from 48 students.",
    tools: ["Unity", "C#", "Blender", "FMOD", "Itch.io"],
    links: [
      { linkType: "video", url: "https://www.youtube.com/watch?v=Tk7dR1fTq2s" },
      { linkType: "demo", url: "https://tanapon-r.itch.io/tuktuk-drift" },
      { linkType: "github", url: "https://github.com/tanapon-r/tuktuk-drift" },
    ],
    media: {
      banner: mockImage("med_a401", "/assets/admin/mock/portfolio-boardgame.png", "Race through a soi"),
      videos: [],
      gallery: [
        mockImage("med_a403", "/assets/admin/mock/portfolio-boardgame.png", "District map"),
        mockImage("med_a404", "/assets/admin/mock/collage-standout.png", "Playtest session"),
        mockImage("med_a405", "/assets/admin/mock/portfolio-character.png", "Tuktuk model"),
      ],
      galleryLimit: 10,
    },
    creator: {
      email: "tanapon.rat@mail.kmutt.ac.th",
      avatarUrl: null,
      faculty: "Faculty of Engineering",
      graduationYear: 2029,
      city: "Nonthaburi",
    },
    teammates: [
      { displayName: "Mint K.", email: "mint.k@mail.kmutt.ac.th" },
      { displayName: "Arm T.", email: "arm.t@mail.kmutt.ac.th" },
    ],
  },
};

export const MOCK_ADMIN_PROJECT_APPROVALS: AdminProjectApprovalsDto = {
  generatedAt: MOCK_ADMIN_GENERATED_AT,
  categories: MOCK_ADMIN_CATEGORIES,
  requests: MOCK_ADMIN_PENDING_CREDIBILITY_REQUESTS.map((request) => ({
    ...request,
    ...DETAILS[request.projectPublicId],
  })),
};
