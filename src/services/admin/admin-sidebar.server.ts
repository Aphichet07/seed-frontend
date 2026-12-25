import { cookies } from "next/headers";
import { ADMIN_SIDEBAR_COOKIE } from "./admin-sidebar";

/** Server only (uses `next/headers`): true when the admin closed the desktop sidebar. */
export async function getAdminSidebarCollapsed(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_SIDEBAR_COOKIE)?.value === "collapsed";
}
