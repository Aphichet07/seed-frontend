import type {
  ExploreHeroCollageColumnDto,
  ExplorePageDataDto,
} from "@/types/user/explore";

/**
 * Hero banner collage layout: 8 columns × 2 stacked tiles (scrolls left in a loop).
 * One set must be wider than the banner (8 × 210px = 1,680px > 1,320px) so the loop never shows a gap.
 * Images are intentionally null until the layout is approved.
 */
const HERO_COLLAGE: ExploreHeroCollageColumnDto[] = [
  { id: "col-1", topRatio: 0.38 },
  { id: "col-2", topRatio: 0.58 },
  { id: "col-3", topRatio: 0.32 },
  { id: "col-4", topRatio: 0.55 },
  { id: "col-5", topRatio: 0.62 },
  { id: "col-6", topRatio: 0.3 },
  { id: "col-7", topRatio: 0.5 },
  { id: "col-8", topRatio: 0.42 },
].map(({ id, topRatio }): ExploreHeroCollageColumnDto => ({
  id,
  topRatio,
  tiles: [
    { id: `${id}-top`, imageUrl: null, alt: "" },
    { id: `${id}-bottom`, imageUrl: null, alt: "" },
  ],
}));

/**
 * Mock data matching the SEEDS Explore page prototype.
 */
export const EXPLORE_PAGE_MOCK_DATA: ExplorePageDataDto = {
  heroCollage: HERO_COLLAGE,
  totalProjects: 10,
  projects: [
    {
      id: "prj_smart_waste",
      slug: "smart-waste-sorting-bin-iot",
      title: "Smart Waste Sorting Bin with IoT",
      description:
        "Automated smart trash bin sorting plastic bottles and aluminum cans using camera vision and IoT sensors.",
      thumbnailUrl: null,
      disciplineId: "science-tech",
      teamName: "GreenLife Team",
      fundingStatus: "funded",
      fundingPercentage: 100,
      currentFundingThb: 6450,
      goalFundingThb: 5990,
      likesCount: 324,
      commentsCount: 34,
    },
    {
      id: "prj_ai_leaves",
      slug: "ai-detection-from-leaves",
      title: "AI Detection from Leaves",
      description:
        "AI mobile app that diagnoses crop diseases from leaf photos to help farmers reduce harvest loss.",
      thumbnailUrl: null,
      disciplineId: "science-tech",
      teamName: "AgricTech Team",
      fundingStatus: "open",
      fundingPercentage: 24,
      currentFundingThb: 1200,
      goalFundingThb: 5000,
      likesCount: 14,
      commentsCount: 3,
    },
    {
      id: "prj_sign_glove",
      slug: "thai-sign-language-translator-glove",
      title: "Thai Sign Language Translator Glove",
      description:
        "Real-time sign language gesture-to-speech wearable translator designed for the hearing impaired.",
      thumbnailUrl: null,
      disciplineId: "science-tech",
      teamName: "MedTech Lab",
      fundingStatus: "closed",
      fundingPercentage: 45,
      currentFundingThb: 2250,
      goalFundingThb: 5000,
      likesCount: 24,
      commentsCount: 14,
    },
    {
      id: "prj_siam_boardgame",
      slug: "siam-kingdom-historical-board-game",
      title: "Siam Kingdom Historical Board Game",
      description:
        "Educational strategy board game featuring hand-illustrated character cards for Thai history lessons.",
      thumbnailUrl: null,
      disciplineId: "art-design",
      teamName: "FineArts Studio",
      fundingStatus: "open",
      fundingPercentage: 60,
      currentFundingThb: 1800,
      goalFundingThb: 3000,
      likesCount: 514,
      commentsCount: 23,
    },
    {
      id: "prj_campus_short_film",
      slug: "voices-of-the-river-short-film",
      title: "Voices of the River Short Film",
      description:
        "A 15-minute documentary short following fishing families along the Chao Phraya as the river changes.",
      thumbnailUrl: null,
      disciplineId: "film-animation",
      teamName: "RiverFrame Studio",
      fundingStatus: "open",
      fundingPercentage: 38,
      currentFundingThb: 3040,
      goalFundingThb: 8000,
      likesCount: 187,
      commentsCount: 19,
    },
    {
      id: "prj_pixel_rpg",
      slug: "lanna-legends-pixel-rpg",
      title: "Lanna Legends Pixel RPG",
      description:
        "A retro pixel-art RPG inspired by Northern Thai folklore, built in Godot with original chiptune music.",
      thumbnailUrl: null,
      disciplineId: "game-development",
      teamName: "8-Bit Monk",
      fundingStatus: "open",
      fundingPercentage: 72,
      currentFundingThb: 5760,
      goalFundingThb: 8000,
      likesCount: 402,
      commentsCount: 41,
    },
    {
      id: "prj_solar_dryer",
      slug: "smart-solar-fruit-dryer",
      title: "Smart Solar Fruit Dryer",
      description:
        "Low-cost solar dryer with humidity sensors that helps community farms preserve mango and banana.",
      thumbnailUrl: null,
      disciplineId: "science-tech",
      teamName: "SunHarvest Lab",
      fundingStatus: "funded",
      fundingPercentage: 100,
      currentFundingThb: 4200,
      goalFundingThb: 4000,
      likesCount: 268,
      commentsCount: 27,
    },
    {
      id: "prj_thai_pattern_font",
      slug: "thai-pattern-display-typeface",
      title: "Thai Pattern Display Typeface",
      description:
        "A bilingual display typeface that blends Thai Kanok ornaments with modern geometric Latin letterforms.",
      thumbnailUrl: null,
      disciplineId: "art-design",
      teamName: "Kanok Type Co.",
      fundingStatus: "closed",
      fundingPercentage: 52,
      currentFundingThb: 1560,
      goalFundingThb: 3000,
      likesCount: 96,
      commentsCount: 8,
    },
    {
      id: "prj_stopmotion",
      slug: "little-tuk-tuk-stop-motion",
      title: "Little Tuk-Tuk Stop Motion",
      description:
        "A clay stop-motion animation about a tiny tuk-tuk exploring Bangkok night markets, made for kids.",
      thumbnailUrl: null,
      disciplineId: "film-animation",
      teamName: "ClayMotion Crew",
      fundingStatus: "open",
      fundingPercentage: 15,
      currentFundingThb: 900,
      goalFundingThb: 6000,
      likesCount: 58,
      commentsCount: 6,
    },
    {
      id: "prj_vr_museum",
      slug: "vr-ayutthaya-museum-tour",
      title: "VR Ayutthaya Museum Tour",
      description:
        "A VR experience that rebuilds Ayutthaya temples in 3D so students can explore history lessons in class.",
      thumbnailUrl: null,
      disciplineId: "game-development",
      teamName: "TimeWarp XR",
      fundingStatus: "open",
      fundingPercentage: 48,
      currentFundingThb: 4800,
      goalFundingThb: 10000,
      likesCount: 211,
      commentsCount: 17,
    },
  ],
};
