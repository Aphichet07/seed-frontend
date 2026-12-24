import type { CreatorDisciplineId } from "@/types/user/landing";
import type {
  CreatedProjectDto,
  ProjectMediaItemDto,
  ProjectStage,
} from "@/types/user/project-create";

function makeMedia(
  id: string,
  url: string,
  fileName: string,
  isCover: boolean
): ProjectMediaItemDto {
  return {
    id,
    fileName,
    mimeType: "image/png",
    dataUrl: url,
    width: 1200,
    height: 750,
    originalSizeBytes: 240_000,
    resizedSizeBytes: 145_000,
    wasResized: true,
    isCover,
  };
}

interface CatalogSeed {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: CreatorDisciplineId;
  stage: ProjectStage;
  faculty: string;
  creatorName: string;
  teamName: string;
  teammates: { name: string; email: string; position: string }[];
  cover: string;
  gallery: string[];
  videoUrl: string;
  githubUrl: string;
  figmaUrl: string;
  tags: string[];
  isFundingEnabled: boolean;
  fundingGoalThb: number | null;
  raisedThb: number;
  fundingDeadline: string;
  likesCount: number;
  commentsCount: number;
  sprints: { title: string; deliverable: string; budgetThb: number | null; targetDate: string }[];
}

export interface PublicProjectCatalogItemDto extends CreatedProjectDto {
  raisedThb: number;
  creatorAvatarUrl: string;
}

const AVATARS = [
  "/assets/landing/avatar-yosapart.jpg",
  "/assets/landing/avatar-nicha.jpg",
  "/assets/landing/avatar-kavin.jpg",
  "/assets/landing/avatar-tae.jpg",
];

const SEEDS: CatalogSeed[] = [
  // ==================== 1–5: SCIENCE / TECH ====================
  {
    slug: "agritech-leaf-disease-ai",
    title: "AgriScan — AI Leaf Disease Detector",
    tagline: "Offline mobile vision app helping Thai farmers diagnose rice and cassava leaf diseases in 3 seconds.",
    description:
      "AgriScan runs a quantized MobileNetV3 model directly on budget Android phones without internet. Built with KMUTT Applied Computer Science students and field-tested with 40 smallholder farms in Ratchaburi.",
    category: "science-tech",
    stage: "mvp",
    faculty: "Science",
    creatorName: "Yosapart Raul",
    teamName: "AgriTech Lab",
    teammates: [
      { name: "Nicha Wong", email: "nicha.won@kmutt.ac.th", position: "UI/UX Designer" },
      { name: "Kavin P.", email: "kavin.p@kmutt.ac.th", position: "AI / ML Engineer" },
    ],
    cover: "/assets/auth/collage-iot.png",
    gallery: ["/assets/auth/collage-app.png", "/assets/landing/portfolio-boardgame.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "https://github.com/seeds-kmutt/agriscan-ai",
    figmaUrl: "https://www.figma.com/file/agriscan-demo",
    tags: ["Python", "TensorFlow Lite", "Flutter", "Edge AI"],
    isFundingEnabled: true,
    fundingGoalThb: 4500,
    raisedThb: 3240,
    fundingDeadline: "2027-02-28",
    likesCount: 148,
    commentsCount: 19,
    sprints: [
      { title: "Sprint 1: Dataset & Edge Model", deliverable: "92% accuracy on 8 crop leaf diseases", budgetThb: 2000, targetDate: "2027-01-20" },
      { title: "Sprint 2: Farmer Pilot Testing", deliverable: "Field testing kit for 40 farms", budgetThb: 2500, targetDate: "2027-02-20" },
    ],
  },
  {
    slug: "campus-air-quality-iot-mesh",
    title: "AeroMesh — Smart Campus PM2.5 Nodes",
    tagline: "Low-cost solar-powered LoRaWAN air quality sensor network providing hyper-local PM2.5 alerts across Bangmod.",
    description:
      "AeroMesh deploys weatherproof ESP32 + PMS5003 nodes across outdoor walkways and sports fields, streaming live AQI readings to a public web dashboard and LINE alert bot.",
    category: "science-tech",
    stage: "prototype",
    faculty: "Engineering",
    creatorName: "Kavin Srisuk",
    teamName: "Bangmod IoT Squad",
    teammates: [
      { name: "Tae W.", email: "tae.w@kmutt.ac.th", position: "Hardware / IoT Engineer" },
      { name: "Ploy S.", email: "ploy.s@kmutt.ac.th", position: "Frontend Developer" },
    ],
    cover: "/assets/auth/collage-app.png",
    gallery: ["/assets/auth/collage-iot.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "https://github.com/seeds-kmutt/aeromesh-iot",
    figmaUrl: "",
    tags: ["ESP32", "LoRaWAN", "Next.js", "MQTT"],
    isFundingEnabled: true,
    fundingGoalThb: 6000,
    raisedThb: 4680,
    fundingDeadline: "2027-03-15",
    likesCount: 112,
    commentsCount: 11,
    sprints: [
      { title: "Sprint 1: 3D Enclosure & PCB", deliverable: "5 weatherproof solar sensor units", budgetThb: 3500, targetDate: "2027-02-10" },
      { title: "Sprint 2: Live Campus Map", deliverable: "Public AQI heatmap & alert bot", budgetThb: 2500, targetDate: "2027-03-10" },
    ],
  },
  {
    slug: "braille-haptic-reader",
    title: "TactileRead — Portable Braille Refresh Pad",
    tagline: "Affordable 8-cell piezoelectric Braille reader that converts Thai PDF textbooks into tactile output via Bluetooth.",
    description:
      "Commercial refreshable Braille displays cost over 50,000 THB. Our team engineered a modular 3D-printed actuator array that brings the bill of materials under 3,500 THB for Thai students with visual impairments.",
    category: "science-tech",
    stage: "prototype",
    faculty: "Engineering",
    creatorName: "Nattapon K.",
    teamName: "AccessTech KMUTT",
    teammates: [
      { name: "Mintra L.", email: "mintra.l@kmutt.ac.th", position: "Embedded Systems Engineer" },
    ],
    cover: "/assets/auth/collage-iot.png",
    gallery: ["/assets/auth/collage-app.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "https://github.com/seeds-kmutt/tactileread",
    figmaUrl: "",
    tags: ["C++", "STM32", "3D Printing", "Accessibility"],
    isFundingEnabled: true,
    fundingGoalThb: 5000,
    raisedThb: 4100,
    fundingDeadline: "2027-03-01",
    likesCount: 204,
    commentsCount: 24,
    sprints: [
      { title: "Sprint 1: Actuator Bench Test", deliverable: "Reliable 8-cell tactile module", budgetThb: 3000, targetDate: "2027-02-05" },
      { title: "Sprint 2: Thai PDF Parser", deliverable: "Bluetooth companion mobile app", budgetThb: 2000, targetDate: "2027-02-25" },
    ],
  },
  {
    slug: "ecotrack-campus-recycling",
    title: "EcoTrack — Smart Bin Vision Sorter",
    tagline: "Computer-vision kiosk that identifies plastic, cans, and paper in real time and rewards students with campus points.",
    description:
      "EcoTrack uses a Raspberry Pi camera above canteen recycling stations to guide proper waste sorting with instant audio-visual cues and leaderboard rewards.",
    category: "science-tech",
    stage: "early_traction",
    faculty: "SIT",
    creatorName: "Pimchanok T.",
    teamName: "GreenCode",
    teammates: [
      { name: "Arm N.", email: "arm.n@kmutt.ac.th", position: "Backend Developer" },
    ],
    cover: "/assets/auth/collage-app.png",
    gallery: ["/assets/auth/collage-iot.png"],
    videoUrl: "",
    githubUrl: "https://github.com/seeds-kmutt/ecotrack",
    figmaUrl: "https://www.figma.com/file/ecotrack-ui",
    tags: ["YOLOv8", "Raspberry Pi", "React", "PostgreSQL"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 89,
    commentsCount: 7,
    sprints: [
      { title: "Sprint 1: Canteen Pilot", deliverable: "Deploy 2 smart bins at LX Building", budgetThb: null, targetDate: "2027-01-30" },
    ],
  },
  {
    slug: "meddose-elderly-reminder",
    title: "MedDose — Voice-Guided Pill Assistant",
    tagline: "Smart medication dispenser with Thai voice prompts and automatic LINE alerts for family caregivers.",
    description:
      "Designed for elderly patients living independently, MedDose dispenses scheduled doses with gentle Thai voice reminders and notifies relatives if a dose is missed by 30 minutes.",
    category: "science-tech",
    stage: "mvp",
    faculty: "Science",
    creatorName: "Thanawat R.",
    teamName: "CarePulse",
    teammates: [
      { name: "Beam P.", email: "beam.p@kmutt.ac.th", position: "Full-Stack Developer" },
    ],
    cover: "/assets/auth/collage-iot.png",
    gallery: ["/assets/auth/collage-app.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "https://github.com/seeds-kmutt/meddose",
    figmaUrl: "",
    tags: ["IoT", "LINE Messaging API", "NestJS", "Arduino"],
    isFundingEnabled: true,
    fundingGoalThb: 3800,
    raisedThb: 2280,
    fundingDeadline: "2027-02-18",
    likesCount: 95,
    commentsCount: 8,
    sprints: [
      { title: "Sprint 1: Dispenser Mechanism", deliverable: "7-day rotary servo tray", budgetThb: 2000, targetDate: "2027-01-25" },
      { title: "Sprint 2: Caregiver Bot", deliverable: "LINE OA alert & schedule sync", budgetThb: 1800, targetDate: "2027-02-15" },
    ],
  },

  // ==================== 6–10: ART / DESIGN ====================
  {
    slug: "interactive-wave-projection",
    title: "Tidal Echo — Interactive Wave Projection",
    tagline: "Real-time generative ocean projection art responding to visitors' footsteps and acoustic ambience.",
    description:
      "Inspired by ukiyo-e woodblock aesthetics and Thai coastal ecology, Tidal Echo uses TouchDesigner and LiDAR depth sensors to turn gallery floors into living, reactive currents.",
    category: "art-design",
    stage: "mvp",
    faculty: "Architecture & Design",
    creatorName: "Nicha Wong",
    teamName: "Studio Nami",
    teammates: [
      { name: "Yosapart Raul", email: "yosapart.rau@kmutt.ac.th", position: "Creative Technologist" },
      { name: "Fern K.", email: "fern.k@kmutt.ac.th", position: "Sound Designer" },
    ],
    cover: "/assets/landing/portfolio-wave.png",
    gallery: ["/assets/auth/collage-standout.png", "/assets/landing/portfolio-cat-burger.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/tidal-echo",
    tags: ["TouchDesigner", "GLSL Shaders", "LiDAR", "Spatial Audio"],
    isFundingEnabled: true,
    fundingGoalThb: 3500,
    raisedThb: 2940,
    fundingDeadline: "2027-02-22",
    likesCount: 176,
    commentsCount: 15,
    sprints: [
      { title: "Sprint 1: Shader & Sensor Rig", deliverable: "60fps fluid wave shader", budgetThb: 1500, targetDate: "2027-01-28" },
      { title: "Sprint 2: Exhibition Setup", deliverable: "3-day showcase at SoA+D Gallery", budgetThb: 2000, targetDate: "2027-02-18" },
    ],
  },
  {
    slug: "standout-thai-typeface",
    title: "StandOut — Modern Looped Thai Display Font",
    tagline: "Open-source geometric Thai + Latin display typeface crafted for editorial posters and university publications.",
    description:
      "StandOut bridges classic Thai calligraphic proportions with clean neo-grotesque geometry, shipped in 4 weights with full OpenType kerning and free student licensing.",
    category: "art-design",
    stage: "early_traction",
    faculty: "Architecture & Design",
    creatorName: "Suda Rattana",
    teamName: "TypeCraft BKK",
    teammates: [
      { name: "Mek P.", email: "mek.p@kmutt.ac.th", position: "Graphic Designer" },
    ],
    cover: "/assets/auth/collage-standout.png",
    gallery: ["/assets/landing/portfolio-wave.png"],
    videoUrl: "",
    githubUrl: "https://github.com/seeds-kmutt/standout-font",
    figmaUrl: "https://www.figma.com/file/standout-specimen",
    tags: ["Glyphs 3", "Typography", "Branding", "Open Source"],
    isFundingEnabled: true,
    fundingGoalThb: 2500,
    raisedThb: 2300,
    fundingDeadline: "2027-02-14",
    likesCount: 162,
    commentsCount: 13,
    sprints: [
      { title: "Sprint 1: 4-Weight Mastering", deliverable: "OTF/WOFF2 specimen release", budgetThb: 2500, targetDate: "2027-02-10" },
    ],
  },
  {
    slug: "popcat-street-merch-zine",
    title: "BiteClub — Pop-Art Risograph Zine & Merch",
    tagline: "Limited-edition 2-color Risograph illustration zine celebrating Bangkok's late-night street food cats.",
    description:
      "Hand-drawn by 4 communication design seniors, BiteClub pairs bold Risograph printing on recycled Thai paper with AR stickers that animate when scanned.",
    category: "art-design",
    stage: "prototype",
    faculty: "Architecture & Design",
    creatorName: "Chaya V.",
    teamName: "RisoCats",
    teammates: [
      { name: "June T.", email: "june.t@kmutt.ac.th", position: "Illustrator" },
      { name: "Oat S.", email: "oat.s@kmutt.ac.th", position: "Print / Packaging Designer" },
    ],
    cover: "/assets/landing/portfolio-cat-burger.png",
    gallery: ["/assets/auth/collage-standout.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/biteclub-zine",
    tags: ["Risograph", "Illustration", "Procreate", "AR"],
    isFundingEnabled: true,
    fundingGoalThb: 3000,
    raisedThb: 1950,
    fundingDeadline: "2027-03-05",
    likesCount: 134,
    commentsCount: 12,
    sprints: [
      { title: "Sprint 1: Print Run 150 Copies", deliverable: "Risograph zine + die-cut stickers", budgetThb: 3000, targetDate: "2027-02-28" },
    ],
  },
  {
    slug: "bamboo-modular-study-lamp",
    title: "LoomLight — Flat-Pack Bamboo Desk Lamp",
    tagline: "Zero-glue flat-pack study lamp woven from sustainable northern Thai bamboo with warm circadian LED dimming.",
    description:
      "LoomLight assembles in 90 seconds without tools and casts glare-free 2700K–4500K lighting tailored for dorm study desks.",
    category: "art-design",
    stage: "prototype",
    faculty: "Industrial Design",
    creatorName: "Kritchai M.",
    teamName: "CraftForm",
    teammates: [],
    cover: "/assets/landing/portfolio-wave.png",
    gallery: ["/assets/auth/collage-board.png"],
    videoUrl: "",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/loomlight-cad",
    tags: ["Industrial Design", "Rhino 3D", "Bamboo Craft", "Sustainability"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 77,
    commentsCount: 6,
    sprints: [
      { title: "Sprint 1: CNC Prototype", deliverable: "Working dimmable bamboo lamp", budgetThb: null, targetDate: "2027-02-01" },
    ],
  },
  {
    slug: "bangmod-transit-wayfinding",
    title: "WayMod — Accessible Campus Wayfinding Kit",
    tagline: "High-contrast bilingual signage and tactile map system redesigned for new students and campus visitors.",
    description:
      "A comprehensive spatial design study auditing 14 key intersections at KMUTT Bangmod and proposing modular aluminum signage with QR audio directions.",
    category: "art-design",
    stage: "mvp",
    faculty: "Architecture & Design",
    creatorName: "Patty N.",
    teamName: "CivicDesign",
    teammates: [
      { name: "Non K.", email: "non.k@kmutt.ac.th", position: "Product Designer" },
    ],
    cover: "/assets/auth/collage-standout.png",
    gallery: ["/assets/landing/portfolio-wave.png"],
    videoUrl: "",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/waymod-system",
    tags: ["Wayfinding", "Figma", "UX Research", "Accessibility"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 68,
    commentsCount: 5,
    sprints: [],
  },

  // ==================== 11–15: FILM & ANIMATION ====================
  {
    slug: "neon-drift-3d-short-film",
    title: "Neon Drift — 3D Stylized Short Film",
    tagline: "A 6-minute cyberpunk-meets-Chao-Phraya 3D animated short about a young courier chasing a lost memory.",
    description:
      "Rendered in Blender Cycles with custom painterly shaders, Neon Drift blends vibrant Bangkok nightscapes with hand-keyed character animation and an original synth-ranat score.",
    category: "film-animation",
    stage: "prototype",
    faculty: "Media Arts",
    creatorName: "Tae Watchara",
    teamName: "FrameZero Studio",
    teammates: [
      { name: "Mook S.", email: "mook.s@kmutt.ac.th", position: "3D Animator" },
      { name: "Best K.", email: "best.k@kmutt.ac.th", position: "Sound Designer" },
    ],
    cover: "/assets/landing/portfolio-character.png",
    gallery: ["/assets/landing/portfolio-wave.png", "/assets/auth/collage-standout.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "",
    figmaUrl: "",
    tags: ["Blender", "3D Animation", "DaVinci Resolve", "Original Score"],
    isFundingEnabled: true,
    fundingGoalThb: 5500,
    raisedThb: 4125,
    fundingDeadline: "2027-03-10",
    likesCount: 219,
    commentsCount: 27,
    sprints: [
      { title: "Sprint 1: Animatic & Rigging", deliverable: "Full 6-min storyboard + hero rigs", budgetThb: 2500, targetDate: "2027-02-05" },
      { title: "Sprint 2: Render Farm & Mix", deliverable: "4K final master + Dolby mix", budgetThb: 3000, targetDate: "2027-03-05" },
    ],
  },
  {
    slug: "last-ferry-bangkok-doc",
    title: "Last Ferry at Pier 14 — Short Documentary",
    tagline: "An intimate 12-minute documentary profiling three generations of wooden boat captains along the Chao Phraya.",
    description:
      "Shot on 16mm-emulated digital cinema cameras over 4 rainy-season mornings, capturing the quiet craft and fading rhythms of Bangkok's river crossings.",
    category: "film-animation",
    stage: "mvp",
    faculty: "Media Arts",
    creatorName: "Lina P.",
    teamName: "RiverLens Collective",
    teammates: [
      { name: "Boss T.", email: "boss.t@kmutt.ac.th", position: "Cinematographer" },
      { name: "Khao N.", email: "khao.n@kmutt.ac.th", position: "Video Editor" },
    ],
    cover: "/assets/landing/portfolio-wave.png",
    gallery: ["/assets/landing/portfolio-character.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "",
    figmaUrl: "",
    tags: ["Documentary", "Cinematography", "Premiere Pro", "Color Grading"],
    isFundingEnabled: true,
    fundingGoalThb: 4000,
    raisedThb: 3360,
    fundingDeadline: "2027-02-26",
    likesCount: 151,
    commentsCount: 14,
    sprints: [
      { title: "Sprint 1: Location Sound & Edit", deliverable: "Director's cut + EN/TH subtitles", budgetThb: 4000, targetDate: "2027-02-20" },
    ],
  },
  {
    slug: "paper-lantern-2d-animation",
    title: "Paper Lanterns — Frame-by-Frame 2D Short",
    tagline: "Hand-drawn 2D animated fable told without dialogue about a stray cat guiding a lost lantern home.",
    description:
      "Drawn at 12fps on TVPaint with watercolor paper textures, Paper Lanterns is our thesis short film aiming for international student animation festivals.",
    category: "film-animation",
    stage: "prototype",
    faculty: "Media Arts",
    creatorName: "Namphet C.",
    teamName: "InkFrame",
    teammates: [
      { name: "Ice W.", email: "ice.w@kmutt.ac.th", position: "2D Animator" },
    ],
    cover: "/assets/landing/portfolio-cat-burger.png",
    gallery: ["/assets/landing/portfolio-character.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "",
    figmaUrl: "",
    tags: ["2D Animation", "TVPaint", "Storyboard", "Watercolor"],
    isFundingEnabled: true,
    fundingGoalThb: 3200,
    raisedThb: 1920,
    fundingDeadline: "2027-03-12",
    likesCount: 128,
    commentsCount: 9,
    sprints: [
      { title: "Sprint 1: Cleanup & Color", deliverable: "1,400 cleaned frames + background art", budgetThb: 3200, targetDate: "2027-03-08" },
    ],
  },
  {
    slug: "midnight-ramen-stopmotion",
    title: "Midnight Broth — Clay Stop-Motion Mini",
    tagline: "A 3-minute handcrafted claymation comedy set inside a miniature 1:12 scale Bangkok noodle stall.",
    description:
      "Every bowl, stool, and neon sign was sculpted from polymer clay and shot frame-by-frame using Dragonframe.",
    category: "film-animation",
    stage: "mvp",
    faculty: "Media Arts",
    creatorName: "Pang J.",
    teamName: "TinySet Lab",
    teammates: [],
    cover: "/assets/landing/portfolio-character.png",
    gallery: ["/assets/landing/portfolio-cat-burger.png"],
    videoUrl: "",
    githubUrl: "",
    figmaUrl: "",
    tags: ["Stop Motion", "Dragonframe", "Miniature Set", "Sculpting"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 93,
    commentsCount: 8,
    sprints: [],
  },
  {
    slug: "echoes-of-siam-vfx-reel",
    title: "Echoes of Ayutthaya — Historical VFX Short",
    tagline: "Photogrammetry and Houdini VFX reconstruction bringing ancient temple courtyards back to life in 4K.",
    description:
      "Combining drone photogrammetry with Unreal Engine 5 Lumen lighting to create an educational historical film sequence.",
    category: "film-animation",
    stage: "early_traction",
    faculty: "Media Arts",
    creatorName: "Win P.",
    teamName: "HeritageFX",
    teammates: [
      { name: "Earth S.", email: "earth.s@kmutt.ac.th", position: "VFX Artist" },
    ],
    cover: "/assets/landing/portfolio-boardgame.png",
    gallery: ["/assets/landing/portfolio-character.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "",
    figmaUrl: "",
    tags: ["Unreal Engine 5", "Houdini", "Photogrammetry", "VFX"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 117,
    commentsCount: 10,
    sprints: [],
  },

  // ==================== 16–20: GAME DEVELOPMENT ====================
  {
    slug: "siam-kingdom-board-game",
    title: "Siam Kingdom — Historical Strategy Board Game",
    tagline: "Tactical 2–4 player tabletop game featuring hand-illustrated Siamese maritime trade routes and diplomacy cards.",
    description:
      "Developed with history lecturers and game design students, Siam Kingdom turns 17th-century maritime trade into a fast 45-minute strategy game with custom wooden tokens.",
    category: "game-development",
    stage: "mvp",
    faculty: "Science",
    creatorName: "Yosapart Raul",
    teamName: "SiamTabletop",
    teammates: [
      { name: "Nicha Wong", email: "nicha.won@kmutt.ac.th", position: "2D Game Artist" },
      { name: "Tae Watchara", email: "tae.w@kmutt.ac.th", position: "Game Designer" },
    ],
    cover: "/assets/landing/portfolio-boardgame.png",
    gallery: ["/assets/auth/collage-board.png", "/assets/landing/portfolio-character.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/siam-kingdom-cards",
    tags: ["Tabletop", "Game Balance", "Illustration", "Print Prototype"],
    isFundingEnabled: true,
    fundingGoalThb: 3000,
    raisedThb: 2040,
    fundingDeadline: "2027-02-25",
    likesCount: 187,
    commentsCount: 21,
    sprints: [
      { title: "Sprint 1: Card Art & Playtest", deliverable: "60 illustrated cards + 30 playtest sessions", budgetThb: 1200, targetDate: "2027-01-30" },
      { title: "Sprint 2: Boxed Prototype Run", deliverable: "20 boxed sets for campus game night", budgetThb: 1800, targetDate: "2027-02-20" },
    ],
  },
  {
    slug: "pixel-tuk-tuk-racer",
    title: "Turbo Tuk-Tuk — Retro Arcade Drift Racer",
    tagline: "Fast-paced 16-bit local co-op arcade racer weaving through Bangkok night markets with power-up street food.",
    description:
      "Built in Unity with custom CRT shaders and 4-player controller support, Turbo Tuk-Tuk brings chaotic couch-multiplayer fun to university game expos.",
    category: "game-development",
    stage: "prototype",
    faculty: "SIT",
    creatorName: "Bank K.",
    teamName: "Soi8 Games",
    teammates: [
      { name: "Fahsai L.", email: "fahsai.l@kmutt.ac.th", position: "Pixel Artist" },
      { name: "Ton P.", email: "ton.p@kmutt.ac.th", position: "Unity Developer" },
    ],
    cover: "/assets/auth/collage-board.png",
    gallery: ["/assets/landing/portfolio-boardgame.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "https://github.com/seeds-kmutt/turbo-tuktuk",
    figmaUrl: "",
    tags: ["Unity", "C#", "Pixel Art", "Local Co-op"],
    isFundingEnabled: true,
    fundingGoalThb: 4200,
    raisedThb: 2940,
    fundingDeadline: "2027-03-08",
    likesCount: 165,
    commentsCount: 16,
    sprints: [
      { title: "Sprint 1: 4 Tracks & Chiptune OST", deliverable: "Playable Steam Next Fest demo", budgetThb: 4200, targetDate: "2027-03-01" },
    ],
  },
  {
    slug: "spirit-lantern-metroidvania",
    title: "Lanna Hollow — 2D Action Metroidvania",
    tagline: "Atmospheric side-scrolling adventure inspired by northern Thai folklore with fluid parry combat.",
    description:
      "Explore hand-painted bamboo forests and mist-filled ruins in Godot 4, mastering lantern-light abilities to unlock hidden paths.",
    category: "game-development",
    stage: "prototype",
    faculty: "Engineering",
    creatorName: "Dew S.",
    teamName: "LannaSoft",
    teammates: [
      { name: "May R.", email: "may.r@kmutt.ac.th", position: "Level Designer" },
    ],
    cover: "/assets/landing/portfolio-character.png",
    gallery: ["/assets/auth/collage-board.png"],
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    githubUrl: "https://github.com/seeds-kmutt/lanna-hollow",
    figmaUrl: "",
    tags: ["Godot 4", "GDScript", "2D Art", "Metroidvania"],
    isFundingEnabled: true,
    fundingGoalThb: 3600,
    raisedThb: 1800,
    fundingDeadline: "2027-03-20",
    likesCount: 141,
    commentsCount: 12,
    sprints: [
      { title: "Sprint 1: Boss Fight Vertical Slice", deliverable: "20-minute playable vertical slice", budgetThb: 3600, targetDate: "2027-03-15" },
    ],
  },
  {
    slug: "vr-chemistry-lab-quest",
    title: "ChemVerse VR — Safe Interactive Lab Sim",
    tagline: "Meta Quest VR chemistry simulator letting high school students run titration and flame tests safely.",
    description:
      "Built for schools with limited lab equipment, ChemVerse VR simulates realistic fluid reactions and step-by-step lab safety coaching.",
    category: "game-development",
    stage: "mvp",
    faculty: "Science",
    creatorName: "Aom N.",
    teamName: "EduXR KMUTT",
    teammates: [
      { name: "Poom T.", email: "poom.t@kmutt.ac.th", position: "Unreal Developer" },
    ],
    cover: "/assets/auth/collage-iot.png",
    gallery: ["/assets/auth/collage-app.png"],
    videoUrl: "",
    githubUrl: "https://github.com/seeds-kmutt/chemverse-vr",
    figmaUrl: "",
    tags: ["VR", "Unity XR", "EdTech", "3D Modeling"],
    isFundingEnabled: false,
    fundingGoalThb: null,
    raisedThb: 0,
    fundingDeadline: "",
    likesCount: 109,
    commentsCount: 9,
    sprints: [],
  },
  {
    slug: "meow-cafe-cozy-sim",
    title: "Purrista — Cozy Cat Cafe Management Sim",
    tagline: "Relaxing mobile & PC cozy game where you brew Thai tea, adopt rescue cats, and decorate a shophouse cafe.",
    description:
      "Featuring lo-fi acoustic beats and 30 quirky cat personalities, Purrista donates a portion of future merch proceeds to campus stray-cat sterilization funds.",
    category: "game-development",
    stage: "early_traction",
    faculty: "SIT",
    creatorName: "Baimon K.",
    teamName: "CozyPaw Studio",
    teammates: [
      { name: "View P.", email: "view.p@kmutt.ac.th", position: "2D Game Artist" },
      { name: "Gun S.", email: "gun.s@kmutt.ac.th", position: "Gameplay Programmer" },
    ],
    cover: "/assets/landing/portfolio-cat-burger.png",
    gallery: ["/assets/auth/collage-board.png", "/assets/landing/portfolio-boardgame.png"],
    videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    githubUrl: "",
    figmaUrl: "https://www.figma.com/file/purrista-ui",
    tags: ["Unity", "Cozy Game", "2D Illustration", "Mobile"],
    isFundingEnabled: true,
    fundingGoalThb: 2800,
    raisedThb: 2520,
    fundingDeadline: "2027-02-20",
    likesCount: 231,
    commentsCount: 29,
    sprints: [
      { title: "Sprint 1: Beta Build & Cat Pack", deliverable: "iOS TestFlight + Android APK beta", budgetThb: 2800, targetDate: "2027-02-15" },
    ],
  },
];

export const PUBLIC_PROJECTS_MOCK: PublicProjectCatalogItemDto[] = SEEDS.map(
  (seed, index) => {
    const coverMedia = makeMedia(
      `pub_cov_${index + 1}`,
      seed.cover,
      `${seed.slug}-cover.png`,
      true
    );
    const galleryMedia = seed.gallery.map((url, gIdx) =>
      makeMedia(
        `pub_gal_${index + 1}_${gIdx + 1}`,
        url,
        `${seed.slug}-${gIdx + 1}.png`,
        false
      )
    );

    return {
      publicId: `prj_pub_${String(index + 1).padStart(2, "0")}`,
      slug: seed.slug,
      status: "published",
      title: seed.title,
      tagline: seed.tagline,
      description: seed.description,
      category: seed.category,
      academicYear: "Year 3",
      faculty: seed.faculty,
      university: "KMUTT",
      creatorName: seed.creatorName,
      creatorAvatarUrl: AVATARS[index % AVATARS.length],
      teamName: seed.teamName,
      teammates: seed.teammates.map((tm) => ({
        ...tm,
        status: "approved" as const,
      })),
      media: [coverMedia, ...galleryMedia],
      coverMediaId: coverMedia.id,
      videoUrl: seed.videoUrl,
      githubUrl: seed.githubUrl,
      figmaUrl: seed.figmaUrl,
      tags: seed.tags,
      stage: seed.stage,
      isFundingEnabled: seed.isFundingEnabled,
      fundingGoalThb: seed.fundingGoalThb,
      raisedThb: seed.raisedThb,
      fundingDeadline: seed.fundingDeadline,
      sprints: seed.sprints.map((s, sIdx) => ({
        id: `pub_spr_${index + 1}_${sIdx + 1}`,
        title: s.title,
        deliverable: s.deliverable,
        budgetThb: s.budgetThb,
        targetDate: s.targetDate,
        status: sIdx === 0 ? ("in_progress" as const) : ("planned" as const),
      })),
      createdAt: new Date(
        Date.now() - (index + 1) * 86_400_000 * 2
      ).toISOString(),
      likesCount: seed.likesCount,
      commentsCount: seed.commentsCount,
      isLikedByMe: false,
      comments: [
        {
          id: `pub_cmt_${index + 1}_1`,
          authorId: "usr_supporter_guest_demo",
          authorName: "Preecha (Alumni Mentor)",
          content:
            "Great execution and clear roadmap! Looking forward to your next sprint milestone.",
          createdAt: new Date(Date.now() - 86_400_000 * 3).toISOString(),
        },
      ],
      progressUpdates: [
        {
          id: `pub_upd_${index + 1}_1`,
          sprintId: seed.sprints[0] ? `pub_spr_${index + 1}_1` : null,
          sprintTitle: seed.sprints[0]?.title ?? null,
          title: "Initial Prototype & Campus Demo",
          summary:
            "Completed our first playable/testable build and collected feedback from faculty mentors and fellow students.",
          images: [galleryMedia[0] ?? coverMedia],
          authorName: seed.creatorName,
          createdAt: new Date(Date.now() - 86_400_000 * 5).toISOString(),
        },
      ],
    };
  }
);
