import { cookies } from "next/headers";
import type { SupportedLocale } from "@/types/shared";
import { ADMIN_LOCALE_COOKIE, parseAdminLocale } from "./admin-locale";

/**
 * Server only (uses `next/headers`): the language `/admin/*` is rendered in,
 * read from the admin locale cookie. EN until the browser has synced it.
 */
export async function getAdminLocale(): Promise<SupportedLocale> {
  const store = await cookies();
  return parseAdminLocale(store.get(ADMIN_LOCALE_COOKIE)?.value);
}
