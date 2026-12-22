/**
 * Navbar capsule settings — edit this file to change tabs or colours.
 * Every colour references a design-token CSS variable from globals.css.
 */

export type AppNavRoute = "explore" | "progress" | "profile";

export interface AppNavTab {
  id: AppNavRoute;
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
  activeBackground:
    "bg-[radial-gradient(ellipse_at_center,#6a6a6a_0%,#4d4d4d_55%,#363636_100%)] shadow-[inset_0_0_12px_rgba(0,0,0,0.45),0_1px_2px_rgba(0,0,0,0.15)]",
  activeText: "text-[var(--color-primary)]",
  /** Inactive tabs */
  inactiveText: "text-[var(--color-secondary)]",
  inactiveHover: "hover:bg-[var(--color-secondary)]/5",
} as const;
