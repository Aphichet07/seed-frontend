import type { LandingPageDataDto } from "@/types/user/landing";

/**
 * Mock data matching the SEEDS Figma prototype + Proof-First Verified Showcase structure.
 */
export const LANDING_PAGE_MOCK_DATA: LandingPageDataDto = {
  heroPreviewCreator: {
    name: "Yosapart Raúl",
    subtitle: "Applied Computer Science  •  Student",
    avatarUrl: "/assets/landing/avatar-yosapart.jpg",
  },
  impactMetrics: [
    {
      id: "min-support",
      value: 20,
      suffix: " THB",
      label: "Starting Micro-Support",
      sublabel: "Bite-sized PromptPay QR tiers anyone can back",
      highlight: true,
    },
    {
      id: "verified-projects",
      value: 128,
      suffix: "+",
      label: "Verified Student Projects",
      sublabel: "Checked with university ID & real prototypes",
    },
    {
      id: "funding-raised",
      value: 485,
      prefix: "฿",
      suffix: "K+",
      label: "Micro-Funding Raised",
      sublabel: "Directly powering student prototypes & theses",
      highlight: true,
    },
    {
      id: "transparency",
      value: 100,
      suffix: "%",
      label: "Milestone Transparency",
      sublabel: "Public devlogs, GitHub/Figma links & receipts",
    },
  ],
  disciplines: [
    { id: "science-tech", label: "Science / Tech" },
    { id: "art-design", label: "Art / Design" },
    { id: "film-animation", label: "Film / Animation" },
    { id: "game-development", label: "Game Development" },
  ],
  showcasePortfolios: {
    "science-tech": {
      disciplineId: "science-tech",
      creatorId: "usr_yosapart_01",
      profileHeaderName: "Yosapart Raul",
      roleBannerTitle: "Student Creator",
      avatarUrl: "/assets/landing/avatar-yosapart.jpg",
      name: "Yosapart Raul",
      faculty: "Faculty of Science",
      major: "Applied Computer Science",
      city: "Bangkok",
      verifications: [
        {
          id: "uni-id",
          title: "University ID",
          subtitle: "Checked by admin",
        },
        {
          id: "prototype",
          title: "Working prototype",
          subtitle: "Reviewed before listing",
        },
        {
          id: "evidence",
          title: "Evidence links",
          subtitle: "GitHub and Figma attached",
        },
      ],
      stats: {
        totalFundingDisplay: "฿2.7K",
        totalFundingThb: 2700,
        allProjectsCount: 16,
        totalLikesCount: 876,
      },
      gallery: [
        {
          id: "gal-1",
          title: "Siam Kingdom Historical Board Game",
          imageUrl: "/assets/landing/portfolio-boardgame.png",
          alt: "Siam Kingdom Historical Board Game prototype",
          slot: "top-left",
        },
        {
          id: "gal-2",
          title: "Great Wave Generative Art Study",
          imageUrl: "/assets/landing/portfolio-wave.png",
          alt: "Great Wave inspired digital artwork",
          slot: "bottom-left",
        },
        {
          id: "gal-3",
          title: "3D Stylized Asset Showcase",
          imageUrl: "/assets/landing/portfolio-cat-burger.png",
          alt: "3D rendered cat holding burger",
          slot: "top-right",
        },
        {
          id: "gal-4",
          title: "Character Concept Illustration",
          imageUrl: "/assets/landing/portfolio-character.png",
          alt: "Character concept illustration",
          slot: "bottom-right",
        },
      ],
      activeProjects: [
        {
          id: "proj_siam_boardgame",
          slug: "siam-kingdom-historical-board-game",
          title: "Siam Kingdom Historical Board Game",
          statusLabel: "Open for funding",
          thumbnailUrl: "/assets/landing/portfolio-boardgame.png",
          fundingPercentage: 60,
          currentFundingThb: 1800,
          goalFundingThb: 3000,
          milestones: [
            {
              id: "ms-sci-1",
              title: "Prototype v1 printed",
              subtitle: "Unlocked at ฿1,000 · Receipt attached",
              targetThb: 1000,
              status: "done",
            },
            {
              id: "ms-sci-2",
              title: "Playtest with 20 students",
              subtitle: "Unlocks at ฿2,000 · ฿200 to go",
              targetThb: 2000,
              status: "in-progress",
            },
            {
              id: "ms-sci-3",
              title: "Final art and print run",
              subtitle: "Unlocks at ฿3,000 · Receipt published when spent",
              targetThb: 3000,
              status: "upcoming",
            },
          ],
        },
      ],
    },
    "art-design": {
      disciplineId: "art-design",
      creatorId: "usr_nicha_02",
      profileHeaderName: "Nicha Siriporn",
      roleBannerTitle: "Student Creator",
      avatarUrl: "/assets/landing/avatar-nicha.jpg",
      name: "Nicha Siriporn",
      faculty: "Fine & Applied Arts",
      major: "Visual Communication Design",
      city: "Bangkok",
      verifications: [
        {
          id: "uni-id",
          title: "University ID",
          subtitle: "Checked by admin",
        },
        {
          id: "prototype",
          title: "Print proof & mockups",
          subtitle: "Reviewed before listing",
        },
        {
          id: "evidence",
          title: "Evidence links",
          subtitle: "Behance and Figma attached",
        },
      ],
      stats: {
        totalFundingDisplay: "฿4.2K",
        totalFundingThb: 4200,
        allProjectsCount: 12,
        totalLikesCount: 1240,
      },
      gallery: [
        {
          id: "art-1",
          title: "Wave Woodblock Print Series",
          imageUrl: "/assets/landing/portfolio-wave.png",
          alt: "Wave print artwork",
          slot: "top-left",
        },
        {
          id: "art-2",
          title: "Tabletop Map Illustration",
          imageUrl: "/assets/landing/portfolio-boardgame.png",
          alt: "Tabletop map design",
          slot: "bottom-left",
        },
        {
          id: "art-3",
          title: "Character Poster Study",
          imageUrl: "/assets/landing/portfolio-character.png",
          alt: "Character poster",
          slot: "top-right",
        },
        {
          id: "art-4",
          title: "Playful Packaging Concept",
          imageUrl: "/assets/landing/portfolio-cat-burger.png",
          alt: "Playful illustration",
          slot: "bottom-right",
        },
      ],
      activeProjects: [
        {
          id: "proj_thai_zine",
          slug: "bangkok-typography-zine-vol-1",
          title: "Bangkok Street Typography Zine Vol. 1",
          statusLabel: "Open for funding",
          thumbnailUrl: "/assets/landing/portfolio-wave.png",
          fundingPercentage: 75,
          currentFundingThb: 3000,
          goalFundingThb: 4000,
          milestones: [
            {
              id: "ms-art-1",
              title: "Field photography & typeface survey",
              subtitle: "Unlocked at ฿1,500 · Receipt attached",
              targetThb: 1500,
              status: "done",
            },
            {
              id: "ms-art-2",
              title: "Riso test prints (30 copies)",
              subtitle: "Unlocked at ฿3,000 · Receipt attached",
              targetThb: 3000,
              status: "done",
            },
            {
              id: "ms-art-3",
              title: "Exhibition launch & bookbinding",
              subtitle: "Unlocks at ฿4,000 · ฿1,000 to go",
              targetThb: 4000,
              status: "in-progress",
            },
          ],
        },
      ],
    },
    "film-animation": {
      disciplineId: "film-animation",
      creatorId: "usr_kavin_03",
      profileHeaderName: "Kavin Techawat",
      roleBannerTitle: "Student Creator",
      avatarUrl: "/assets/landing/avatar-kavin.jpg",
      name: "Kavin Techawat",
      faculty: "Communication Arts",
      major: "Film & Digital Animation",
      city: "Chiang Mai",
      verifications: [
        {
          id: "uni-id",
          title: "University ID",
          subtitle: "Checked by admin",
        },
        {
          id: "prototype",
          title: "Animatic & storyboard",
          subtitle: "Reviewed before listing",
        },
        {
          id: "evidence",
          title: "Evidence links",
          subtitle: "Vimeo reel and Drive attached",
        },
      ],
      stats: {
        totalFundingDisplay: "฿5.8K",
        totalFundingThb: 5800,
        allProjectsCount: 9,
        totalLikesCount: 980,
      },
      gallery: [
        {
          id: "film-1",
          title: "Short Film Keyframe",
          imageUrl: "/assets/landing/portfolio-character.png",
          alt: "Short film keyframe",
          slot: "top-left",
        },
        {
          id: "film-2",
          title: "3D Rigging Reel",
          imageUrl: "/assets/landing/portfolio-cat-burger.png",
          alt: "3D rigging test",
          slot: "bottom-left",
        },
        {
          id: "film-3",
          title: "Storyboard Set Design",
          imageUrl: "/assets/landing/portfolio-boardgame.png",
          alt: "Storyboard set",
          slot: "top-right",
        },
        {
          id: "film-4",
          title: "Color Script Exploration",
          imageUrl: "/assets/landing/portfolio-wave.png",
          alt: "Color script",
          slot: "bottom-right",
        },
      ],
      activeProjects: [
        {
          id: "proj_animated_short",
          slug: "paper-lantern-animated-short",
          title: "Paper Lantern — 2D/3D Thesis Short Film",
          statusLabel: "Open for funding",
          thumbnailUrl: "/assets/landing/portfolio-character.png",
          fundingPercentage: 82,
          currentFundingThb: 4100,
          goalFundingThb: 5000,
          milestones: [
            {
              id: "ms-film-1",
              title: "Character rigs & scene blocking",
              subtitle: "Unlocked at ฿2,000 · Receipt attached",
              targetThb: 2000,
              status: "done",
            },
            {
              id: "ms-film-2",
              title: "Cloud render farm & sound mix",
              subtitle: "Unlocked at ฿4,000 · Receipt attached",
              targetThb: 4000,
              status: "done",
            },
            {
              id: "ms-film-3",
              title: "Festival submission & screening",
              subtitle: "Unlocks at ฿5,000 · ฿900 to go",
              targetThb: 5000,
              status: "in-progress",
            },
          ],
        },
      ],
    },
    "game-development": {
      disciplineId: "game-development",
      creatorId: "usr_tae_04",
      profileHeaderName: "Tae Mongkol",
      roleBannerTitle: "Student Creator",
      avatarUrl: "/assets/landing/avatar-tae.jpg",
      name: "Tae Mongkol",
      faculty: "Information Technology",
      major: "Game Design & Interactive Media",
      city: "Bangkok",
      verifications: [
        {
          id: "uni-id",
          title: "University ID",
          subtitle: "Checked by admin",
        },
        {
          id: "prototype",
          title: "Playable build v0.4",
          subtitle: "Reviewed before listing",
        },
        {
          id: "evidence",
          title: "Evidence links",
          subtitle: "GitHub and Itch.io attached",
        },
      ],
      stats: {
        totalFundingDisplay: "฿6.4K",
        totalFundingThb: 6400,
        allProjectsCount: 14,
        totalLikesCount: 1520,
      },
      gallery: [
        {
          id: "game-1",
          title: "Tactical Tabletop Prototype",
          imageUrl: "/assets/landing/portfolio-boardgame.png",
          alt: "Tactical tabletop prototype",
          slot: "top-left",
        },
        {
          id: "game-2",
          title: "Hero Character Turnaround",
          imageUrl: "/assets/landing/portfolio-character.png",
          alt: "Hero character turnaround",
          slot: "bottom-left",
        },
        {
          id: "game-3",
          title: "Shader & Water Lighting Test",
          imageUrl: "/assets/landing/portfolio-wave.png",
          alt: "Water lighting test",
          slot: "top-right",
        },
        {
          id: "game-4",
          title: "NPC Companion Asset",
          imageUrl: "/assets/landing/portfolio-cat-burger.png",
          alt: "NPC companion asset",
          slot: "bottom-right",
        },
      ],
      activeProjects: [
        {
          id: "proj_lanternfall",
          slug: "lanternfall-indie-action-rpg",
          title: "Lanternfall: Dynamic Lighting Indie Demo",
          statusLabel: "Open for funding",
          thumbnailUrl: "/assets/landing/portfolio-boardgame.png",
          fundingPercentage: 68,
          currentFundingThb: 3400,
          goalFundingThb: 5000,
          milestones: [
            {
              id: "ms-game-1",
              title: "Dynamic lantern lighting engine",
              subtitle: "Unlocked at ฿1,500 · Receipt attached",
              targetThb: 1500,
              status: "done",
            },
            {
              id: "ms-game-2",
              title: "First boss & 3-phase combat",
              subtitle: "Unlocks at ฿3,500 · ฿100 to go",
              targetThb: 3500,
              status: "in-progress",
            },
            {
              id: "ms-game-3",
              title: "Public playable Steam demo",
              subtitle: "Unlocks at ฿5,000 · Receipt published when spent",
              targetThb: 5000,
              status: "upcoming",
            },
          ],
        },
      ],
    },
  },
  researchCards: [
    {
      id: "creators",
      badgeText: "For Student Creators (Years 1–4 & Alumni ≤ 2 Yrs)",
      title: "Turn Classroom Assignments into Funded Portfolios",
      description:
        "No more complex grant paperwork (37.3% pain point) or fear of idea theft. Showcase your work with full privacy control.",
      bullets: [
        {
          title: "4-Step Guided Creation:",
          description:
            "Simple progressive wizard with clear media rules (up to 10 images ≤ 5MB + YouTube/Vimeo embed).",
        },
        {
          title: "Privacy & Copyright Protection:",
          description:
            "Toggle personal contact visibility and apply automatic ownership watermarks.",
        },
        {
          title: "Traceable Approval Status:",
          description:
            "Real-time dashboard badges (Open for Funding, Pending Admin, or Revision Feedback).",
        },
      ],
      ctaLabel: "Create Your Project",
      ctaHref: "/projects/create",
      theme: "dark",
    },
    {
      id: "supporters",
      badgeText: "For Supporters, Alumni & Mentors",
      title: "Back Real Projects with 100% Transparency",
      description:
        "Built for micro-funders: verify source code and prototypes in seconds, support with Bite-sized Tiers, and track every milestone.",
      bullets: [
        {
          title: "Verified Evidence Links:",
          description:
            "Inspect real GitHub repositories, Figma prototypes, and admin-approved credentials before backing.",
        },
        {
          title: "Bite-Sized Micro-Funding:",
          description:
            "Quick-select 20 THB, 50 THB, 100 THB or custom amounts via simulated PromptPay QR.",
        },
        {
          title: "Dedicated Progress & Contact Hub:",
          description:
            "Follow milestone timelines, view expense receipts, and message student teams directly.",
        },
      ],
      ctaLabel: "Explore Project",
      ctaHref: "/explore",
      theme: "primary",
    },
  ],
};
