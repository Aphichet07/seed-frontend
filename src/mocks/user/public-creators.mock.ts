import { creatorNameToSlug } from "@/lib/user-session";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";
import { PUBLIC_PROJECTS_MOCK } from "@/mocks/user/projects-public.mock";
import type { CreatedProjectDto } from "@/types/user/project-create";

export interface PublicCreatorProfile {
  displayName: string;
  handle: string;
  avatarUrl: string;
  bannerColor: string;
  university: string;
  faculty: string;
  major: string;
  graduationYear: number;
  bio: string;
  skills: string[];
  totalFundingDisplay: string;
  allProjectsCount: number;
  totalLikesCount: number;
}

const PORTRAIT_AVATARS = [
  "/assets/landing/avatar-nicha.jpg",
  "/assets/landing/avatar-kavin.jpg",
  "/assets/landing/avatar-tae.jpg",
  "/assets/landing/avatar-yosapart.jpg",
];

const BANNER_COLORS = [
  "#1D6CE2", // SEEDS Blue
  "#DB2777", // Magenta Pink
  "#059669", // Emerald
  "#7C3AED", // Violet Pulse
  "#EA580C", // Sunset Orange
  "#0891B2", // Ocean Teal
  "#4F46E5", // Royal Indigo
  "#D97706", // Amber Gold
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

const KNOWN_CREATOR_OVERRIDES: Record<
  string,
  Partial<PublicCreatorProfile>
> = {
  "yosapart-raul": {
    displayName: STUDENT_PROFILE_MOCK.displayName,
    avatarUrl: STUDENT_PROFILE_MOCK.avatarUrl,
    bannerColor: STUDENT_PROFILE_MOCK.bannerColor ?? "#1D6CE2",
    university: STUDENT_PROFILE_MOCK.sso.university,
    faculty: STUDENT_PROFILE_MOCK.sso.faculty,
    major: STUDENT_PROFILE_MOCK.sso.major,
    graduationYear: STUDENT_PROFILE_MOCK.sso.graduationYear ?? 2027,
    bio: STUDENT_PROFILE_MOCK.bio,
    skills: STUDENT_PROFILE_MOCK.skills,
  },
  "nicha-wong": {
    displayName: "Nicha Wong",
    avatarUrl: "/assets/landing/avatar-nicha.jpg",
    bannerColor: "#DB2777",
    university: "KMUTT",
    faculty: "Architecture & Design",
    major: "Visual Communication Design",
    graduationYear: 2027,
    bio: "Interactive media designer crafting generative installations, spatial audio, and human-centered UI/UX prototypes.",
    skills: ["TouchDesigner", "Figma", "GLSL Shaders", "UI/UX Design", "LiDAR"],
  },
  "kavin-p": {
    displayName: "Kavin P.",
    avatarUrl: "/assets/landing/avatar-kavin.jpg",
    bannerColor: "#059669",
    university: "KMUTT",
    faculty: "Engineering",
    major: "Computer Engineering",
    graduationYear: 2027,
    bio: "AI/ML & embedded systems student building edge-inference models for sustainable agriculture and smart campus sensors.",
    skills: ["Python", "PyTorch", "Edge AI", "ESP32", "Computer Vision"],
  },
  "tae-s": {
    displayName: "Tae S.",
    avatarUrl: "/assets/landing/avatar-tae.jpg",
    bannerColor: "#EA580C",
    university: "KMUTT",
    faculty: "Media Technology",
    major: "Game & Interactive Media",
    graduationYear: 2026,
    bio: "Game designer & 3D technical artist focused on Thai folklore storytelling and tactile gameplay prototypes.",
    skills: ["Unity", "Blender", "C#", "Shader Graph", "Game Design"],
  },
};

function formatFundingShort(thb: number): string {
  if (thb >= 1000) {
    const k = thb / 1000;
    return `฿${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K`;
  }
  return `฿${thb.toLocaleString()}`;
}

export function getCreatorProjects(
  nameOrSlug: string,
  catalog: CreatedProjectDto[] = PUBLIC_PROJECTS_MOCK
): CreatedProjectDto[] {
  const handle = creatorNameToSlug(decodeURIComponent(nameOrSlug));
  return catalog.filter((proj) => {
    if (creatorNameToSlug(proj.creatorName) === handle) return true;
    return (proj.teammates ?? []).some(
      (tm) =>
        tm.status !== "pending" &&
        creatorNameToSlug(tm.name ?? tm.email) === handle
    );
  });
}

export function resolvePublicCreator(
  nameOrSlug: string,
  catalog: CreatedProjectDto[] = PUBLIC_PROJECTS_MOCK
): PublicCreatorProfile | null {
  const decoded = decodeURIComponent(nameOrSlug).trim();
  const handle = creatorNameToSlug(decoded);
  const normalizedHandle = handle === "yosapart" ? "yosapart-raul" : handle;

  const projects = getCreatorProjects(normalizedHandle, catalog);
  const override = KNOWN_CREATOR_OVERRIDES[normalizedHandle];

  if (!override && projects.length === 0) {
    // Allow graceful fallback if name was passed directly from a team row
    if (!decoded || decoded.includes("/")) return null;
  }

  const firstProj = projects[0];
  const matchedTeammate = firstProj?.teammates?.find(
    (tm) => creatorNameToSlug(tm.name ?? tm.email) === normalizedHandle
  );

  const displayName =
    override?.displayName ??
    (firstProj && creatorNameToSlug(firstProj.creatorName) === normalizedHandle
      ? firstProj.creatorName
      : matchedTeammate?.name ?? decoded);

  const h = hashString(normalizedHandle);
  const avatarUrl =
    override?.avatarUrl ?? PORTRAIT_AVATARS[h % PORTRAIT_AVATARS.length];
  const bannerColor =
    override?.bannerColor ?? BANNER_COLORS[h % BANNER_COLORS.length];

  const derivedSkills = Array.from(
    new Set(projects.flatMap((p) => p.tags ?? []))
  ).slice(0, 8);

  const totalLikes = projects.reduce((sum, p) => sum + (p.likesCount ?? 0), 0);
  const estimatedFundingThb = projects.reduce((sum, p) => {
    if (!p.isFundingEnabled || !p.fundingGoalThb) return sum;
    return sum + Math.round(p.fundingGoalThb * 0.58);
  }, 0);

  return {
    displayName,
    handle: normalizedHandle,
    avatarUrl,
    bannerColor,
    university: override?.university ?? firstProj?.university ?? "KMUTT",
    faculty:
      override?.faculty ??
      firstProj?.faculty ??
      (firstProj?.teamName ? `Team ${firstProj.teamName}` : "KMUTT Creator"),
    major:
      override?.major ??
      matchedTeammate?.position ??
      "Applied Technology & Design",
    graduationYear: override?.graduationYear ?? 2027,
    bio:
      override?.bio ??
      firstProj?.tagline ??
      "Verified KMUTT student creator building real-world prototypes and open milestones on SEEDS.",
    skills: override?.skills ?? derivedSkills,
    totalFundingDisplay:
      normalizedHandle === "yosapart-raul"
        ? STUDENT_PROFILE_MOCK.stats.totalFundingDisplay
        : formatFundingShort(Math.max(1200, estimatedFundingThb)),
    allProjectsCount:
      normalizedHandle === "yosapart-raul"
        ? Math.max(projects.length, STUDENT_PROFILE_MOCK.stats.allProjectsCount)
        : Math.max(1, projects.length),
    totalLikesCount:
      normalizedHandle === "yosapart-raul"
        ? Math.max(totalLikes, STUDENT_PROFILE_MOCK.stats.totalLikesCount)
        : Math.max(48, totalLikes),
  };
}
