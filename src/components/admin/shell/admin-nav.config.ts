import type { AdminShellTranslations } from "@/i18n/admin/admin-shell.translations";
import type { AdminIconName } from "./AdminIcons";

/**
 * Admin route map (single source of truth for links + sidebar).
 */
export const ADMIN_ROUTES = {
  dashboard: "/admin",
  projectApprovals: "/admin/project-approvals",
  fundingRequests: "/admin/funding-requests",
  users: "/admin/users",
} as const;

export interface AdminNavItem {
  /** Key into `AdminShellTranslations.nav.items`. */
  labelKey: keyof AdminShellTranslations["nav"]["items"];
  href: string;
  icon: AdminIconName;
}

export interface AdminNavSection {
  /** Key into `AdminShellTranslations.nav.sections`. */
  headingKey: keyof AdminShellTranslations["nav"]["sections"];
  items: AdminNavItem[];
}

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    headingKey: "operations",
    items: [
      { labelKey: "dashboard", href: ADMIN_ROUTES.dashboard, icon: "dashboard" },
    ],
  },
  {
    headingKey: "approvalQueues",
    items: [
      {
        labelKey: "projectApprovals",
        href: ADMIN_ROUTES.projectApprovals,
        icon: "projectApprovals",
      },
      {
        labelKey: "fundingRequests",
        href: ADMIN_ROUTES.fundingRequests,
        icon: "fundingRequests",
      },
    ],
  },
  {
    headingKey: "management",
    items: [{ labelKey: "users", href: ADMIN_ROUTES.users, icon: "users" }],
  },
];

/** `/admin` matches exactly; sub-sections also match their nested routes. */
export function isAdminNavItemActive(href: string, pathname: string): boolean {
  if (href === ADMIN_ROUTES.dashboard) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
