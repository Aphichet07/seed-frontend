import type { CreatorDisciplineId } from "@/types/user/landing";

/**
 * SEEDS Design System Tokens
 * Extracted directly from Figma "Design system" (node 16:49).
 *
 * Use these tokens across components and CSS variables so the entire
 * frontend team stays consistent.
 */
export const DESIGN_TOKENS = {
  typography: {
    english: '"LINE Seed Sans TH", ui-sans-serif, system-ui, sans-serif',
    thai: '"LINE Seed Sans TH", sans-serif',
    combined:
      '"LINE Seed Sans TH", "Google Sans Flex", ui-sans-serif, system-ui, sans-serif',
  },
  colors: {
    /** Core Brand Surfaces & Text */
    primary: "#FFFFFF",
    secondary: "#000000",

    /** Primary Interactive / Action Accent */
    accent: "#1D6CE2",
    action: "#1D6CE2",
    actionHover: "#175CC4",

    /** Neutral UI Tokens */
    borderSubtle: "#D9D9D9",
    textMuted: "#666666",
    surfaceMuted: "rgba(217, 217, 217, 0.2)",

    /** Color Status (Figma node 171:341) */
    status: {
      error: "#FF0000",
      pending: "#FFA600",
      success: "#00C300",
      fundingProgress: "#0BE500",
    },

    /** Color Category (Figma node 195:34) */
    category: {
      "science-tech": "#0D9488", // Teal
      "art-design": "#EC4899", // Pink
      "film-animation": "#4F46E5", // Indigo
      "game-development": "#7C3AED", // Purple
    } satisfies Record<CreatorDisciplineId, string>,
  },
} as const;

export function getCategoryColor(disciplineId: CreatorDisciplineId): string {
  return DESIGN_TOKENS.colors.category[disciplineId];
}
