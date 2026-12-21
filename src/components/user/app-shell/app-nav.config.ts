import type { ExploreTranslations } from "@/i18n/user/explore.translations";

/**
 * Navbar capsule settings — edit this file to change tabs or colours.
 * Every colour references a design-token CSS variable from globals.css.
 */

export interface AppNavTab {
  id: keyof ExploreTranslations["nav"];
  href: string;
}

export const APP_NAV_TABS: AppNavTab[] = [
  { id: "explore", href: "/explore" },
  { id: "progress", href: "/progress" },
  { id: "profile", href: "/profile" },
];

export const APP_NAV_COLORS = {
  /** Capsule surface — same frosted glass as LandingNavbar (see .glass-navbar in globals.css) */
  capsuleBackground: "glass-navbar",
  /** Active tab pill (current page) */
  activeBackground: "bg-[var(--color-text-muted)]",
  activeText: "text-[var(--color-primary)]",
  /** Inactive tabs */
  inactiveText: "text-[var(--color-secondary)]",
  inactiveHover: "hover:bg-[var(--color-secondary)]/5",
} as const;
