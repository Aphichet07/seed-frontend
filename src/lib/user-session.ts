export type ActiveUserRole = "student" | "supporter";

export const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";
export const USER_ROLE_STORAGE_KEY = "seeds_user_role";
export const WISHLIST_STORAGE_KEY = "seeds_wishlist_projects";

export function getStoredUserRole(): ActiveUserRole {
  if (typeof window === "undefined") return "student";
  try {
    const stored = window.localStorage.getItem(USER_ROLE_STORAGE_KEY);
    if (stored === "supporter" || stored === "student") {
      return stored;
    }
    const token = window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? "";
    if (token.toLowerCase().includes("supporter")) {
      return "supporter";
    }
  } catch {
    // Ignore storage errors
  }
  return "student";
}

export function saveUserRole(role: ActiveUserRole) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(USER_ROLE_STORAGE_KEY, role);
    window.dispatchEvent(new Event("seeds-auth-change"));
  } catch {
    // Ignore storage errors
  }
}

export function clearUserSession() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    window.localStorage.removeItem(USER_ROLE_STORAGE_KEY);
    window.dispatchEvent(new Event("seeds-auth-change"));
  } catch {
    // Ignore storage errors
  }
}

export function getWishlistProjectIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export function saveWishlistProjectIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Generates a clean, URL-safe public profile handle from a creator's display name.
 * e.g. "Yosapart Raul" -> "yosapart-raul", "Patty N." -> "patty-n"
 */
export function creatorNameToSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\u0E00-\u0E7F\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "student-creator"
  );
}
