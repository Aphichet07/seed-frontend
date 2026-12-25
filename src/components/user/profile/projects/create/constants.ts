import type { CreatorDisciplineId } from "@/types/user/landing";
import type { ProjectStage } from "@/types/user/project-create";

export const LOCALE_STORAGE_KEY = "seeds_locale";
export const MAX_TITLE_CHARS = 150;
export const MAX_SHORT_DESC_CHARS = 200; // Jira PS-03 AC
export const MAX_FULL_DESC_CHARS = 2000; // Jira PS-09 Rich Text Description
export const MAX_TEAM_MEMBERS = 5; // Including Project Owner (1 owner + up to 4 invited)

export const CATEGORIES: CreatorDisciplineId[] = [
  "science-tech",
  "art-design",
  "film-animation",
  "game-development",
];

export const STAGES: ProjectStage[] = [
  "idea",
  "prototype",
  "mvp",
  "early_traction",
  "growth",
];

export const ROLE_SUGGESTIONS_BY_CATEGORY: Record<CreatorDisciplineId, string[]> = {
  "science-tech": [
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "Mobile Developer",
    "AI / ML Engineer",
    "Data Scientist",
    "Hardware / IoT Engineer",
    "Embedded Systems Engineer",
    "Robotics Engineer",
    "Cloud / DevOps Engineer",
    "Cybersecurity Engineer",
    "QA / Test Engineer",
    "Researcher",
    "Systems Architect",
  ],
  "art-design": [
    "UI / UX Designer",
    "Product Designer",
    "Graphic Designer",
    "Brand Designer",
    "Illustrator",
    "3D Artist",
    "Industrial Designer",
    "Motion Designer",
    "Packaging Designer",
    "Typography Designer",
    "Art Director",
    "Exhibition Designer",
  ],
  "film-animation": [
    "Director",
    "Producer",
    "Screenwriter",
    "Cinematographer / DOP",
    "Video Editor",
    "2D Animator",
    "3D Animator",
    "VFX Artist",
    "Storyboard Artist",
    "Sound Designer",
    "Music Composer",
    "Colorist",
    "Lighting Artist",
    "Voice Actor",
  ],
  "game-development": [
    "Game Designer",
    "Game Programmer",
    "Gameplay Engineer",
    "Level Designer",
    "Character Artist",
    "Environment Artist",
    "Technical Artist",
    "Shader / Graphics Programmer",
    "Narrative Designer",
    "Game Sound Designer",
    "Game Producer",
    "QA Playtester",
  ],
};

export const SHARED_TEAM_ROLES = [
  "Project Manager",
  "Product Manager",
  "Researcher",
  "Business Analyst",
  "Marketing & PR",
  "Content Writer",
  "Presenter / Pitcher",
  "Finance & Operations",
];

export const ALL_ROLE_SUGGESTIONS: string[] = Array.from(
  new Set([
    ...Object.values(ROLE_SUGGESTIONS_BY_CATEGORY).flat(),
    ...SHARED_TEAM_ROLES,
  ])
);
