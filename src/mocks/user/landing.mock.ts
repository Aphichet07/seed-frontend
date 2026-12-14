import type { LandingPageDataDto } from "@/types/user/landing";

/**
 * Mock data matching the SEEDS Figma prototype (Landing-page node 309:2)
 * with unique creator avatars per discipline and supporter impact metrics.
 */
export const LANDING_PAGE_MOCK_DATA: LandingPageDataDto = {
  heroPreviewCreator: {
    name: "Yosapart Raúl",
    subtitle: "Applied Computer Science  •  Student",
    avatarUrl: "/assets/landing/avatar-yosapart.png",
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
      avatarUrl: "/assets/landing/avatar-yosapart.png",
      name: "Yosapart Raul",
      faculty: "Science",
      major: "Applied Computer Science",
      city: "Bangkok, Thailand",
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
          thumbnailUrl: "/assets/landing/portfolio-boardgame.png",
          fundingPercentage: 60,
          currentFundingThb: 1800,
          goalFundingThb: 3000,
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
      city: "Bangkok, Thailand",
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
          thumbnailUrl: "/assets/landing/portfolio-wave.png",
          fundingPercentage: 75,
          currentFundingThb: 3000,
          goalFundingThb: 4000,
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
      city: "Chiang Mai, Thailand",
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
          thumbnailUrl: "/assets/landing/portfolio-character.png",
          fundingPercentage: 82,
          currentFundingThb: 4100,
          goalFundingThb: 5000,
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
      city: "Bangkok, Thailand",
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
          thumbnailUrl: "/assets/landing/portfolio-boardgame.png",
          fundingPercentage: 68,
          currentFundingThb: 3400,
          goalFundingThb: 5000,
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
      ctaHref: "/create",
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
            "Quick-select 20 THB, 30 THB, 40 THB or custom amounts via simulated PromptPay QR.",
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
