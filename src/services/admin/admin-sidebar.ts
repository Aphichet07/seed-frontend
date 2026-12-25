/**
 * Desktop sidebar open / closed, remembered in an admin-only cookie
 * (Path=/admin) so the server renders the shell in the right state — no
 * flash of the wrong width on reload.
 */
export const ADMIN_SIDEBAR_COOKIE = "seeds_admin_sidebar";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Browser only. */
export function writeAdminSidebarCookie(collapsed: boolean): void {
  document.cookie = `${ADMIN_SIDEBAR_COOKIE}=${collapsed ? "collapsed" : "expanded"}; Path=/admin; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
}
