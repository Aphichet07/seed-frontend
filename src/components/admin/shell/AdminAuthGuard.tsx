"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { USE_MOCK_DATA } from "@/lib/api-client";
import {
  buildAdminLoginHref,
  readAdminAccessToken,
  subscribeToAdminSession,
} from "@/services/admin/admin-session";

/** `null` on the server = "not known yet"; `""` in the browser = no token. */
const getClientToken = () => readAdminAccessToken() ?? "";
const getServerToken = () => null;

/**
 * Lets `/admin/*` show only after login.
 * Without a token it redirects to `/login?next=<current admin path>`.
 *
 * Mock mode (`NEXT_PUBLIC_USE_MOCK_DATA=true`, the default while the backend
 * is in development): the gate is skipped and `/admin` opens without a token,
 * because the mock login page does not return to `?next=`. With the real
 * backend (`=false`) the gate is on again. The flag is inlined at build time,
 * so the server and the browser always agree (no hydration mismatch).
 *
 * The page itself is still rendered on the server and sent as HTML; it just
 * stays hidden until the browser has confirmed the token. So once the check
 * passes the page appears straight away — the browser does not have to build
 * the whole admin UI from JavaScript first. (The token lives in localStorage,
 * which only the browser can read; this is a UX gate, real protection must
 * come from the backend admin endpoints.)
 */
export function AdminAuthGuard({
  checkingLabel,
  redirectingLabel,
  children,
}: {
  checkingLabel: string;
  redirectingLabel: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useSyncExternalStore(subscribeToAdminSession, getClientToken, getServerToken);

  useEffect(() => {
    if (!USE_MOCK_DATA && token === "") router.replace(buildAdminLoginHref(pathname));
  }, [token, pathname, router]);

  if (USE_MOCK_DATA) return <>{children}</>;

  return (
    <>
      {!token && (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-screen items-center justify-center bg-[var(--color-primary)] text-[14px] text-[var(--color-text-muted)]"
        >
          {token === "" ? redirectingLabel : checkingLabel}
        </div>
      )}
      <div hidden={!token}>{children}</div>
    </>
  );
}
