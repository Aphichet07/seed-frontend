import type { SupportedLocale } from "@/types/shared";

/**
 * Admin language, mirrored into a cookie so the server can render `/admin/*`
 * in the right language (localStorage alone is invisible to the server).
 *
 * - `seeds_locale` in localStorage stays the source of truth: the User side
 *   writes it, and the admin switch writes it too.
 * - `seeds_admin_locale` is an admin-only copy (Path=/admin, so it is never
 *   sent to User pages). AdminLocaleProvider keeps the two in sync.
 */
export const ADMIN_LOCALE_COOKIE = "seeds_admin_locale";
export const LOCALE_STORAGE_KEY = "seeds_locale";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function parseAdminLocale(value: string | null | undefined): SupportedLocale {
  return value === "TH" ? "TH" : "EN";
}

/** Browser only. `null` when nothing was ever chosen (or storage is blocked). */
export function readStoredLocale(): SupportedLocale | null {
  try {
    const value = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return value === "TH" || value === "EN" ? value : null;
  } catch {
    return null;
  }
}

/** Browser only. Saves the choice for the User side and the admin server render. */
export function storeLocale(locale: SupportedLocale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage blocked (private mode etc.): the cookie below still carries it.
  }
  writeAdminLocaleCookie(locale);
}

/** Browser only. */
export function writeAdminLocaleCookie(locale: SupportedLocale): void {
  document.cookie = `${ADMIN_LOCALE_COOKIE}=${locale}; Path=/admin; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
}
