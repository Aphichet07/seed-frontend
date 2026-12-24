/**
 * Admin session helpers (client-only).
 *
 * The app keeps the JWT in localStorage under the same key the User-side
 * auth service writes after login. There is no cookie, so the `/admin`
 * gate can only run in the browser — it is a UX gate, not a security
 * boundary. Real protection must come from backend admin endpoints that
 * check `users.is_admin`.
 */
const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";

export function readAdminAccessToken(): string | null {
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Re-run subscribers when the token changes in another tab. */
export function subscribeToAdminSession(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/** Login route plus where to come back to. */
export function buildAdminLoginHref(returnTo: string): string {
  return `/login?next=${encodeURIComponent(returnTo)}`;
}
