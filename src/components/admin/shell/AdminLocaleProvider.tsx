"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useOptimistic,
  useRef,
  useTransition,
} from "react";
import {
  readStoredLocale,
  storeLocale,
  writeAdminLocaleCookie,
} from "@/services/admin/admin-locale";
import type { SupportedLocale } from "@/types/shared";

interface AdminLocaleContextValue {
  /** Language the server rendered the page in. */
  locale: SupportedLocale;
  /** What the switch shows: jumps to the new choice while the page re-renders. */
  pendingLocale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
}

const AdminLocaleContext = createContext<AdminLocaleContextValue | null>(null);

/**
 * EN/TH for every `/admin/*` page. Pages are rendered on the server in the
 * cookie's language, so text arrives as ready-made HTML (no translation tables
 * or formatting code shipped to the browser).
 *
 * Switching language saves it (localStorage + admin cookie) and asks the
 * server for the page again (`router.refresh()`); client state such as the
 * selected row or filter is kept. If the User side changed the language
 * (localStorage differs from the cookie), the cookie is synced on load.
 */
export function AdminLocaleProvider({
  locale,
  children,
}: {
  locale: SupportedLocale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [pendingLocale, setPendingLocale] = useOptimistic(locale);

  const rerenderIn = useCallback(
    (next: SupportedLocale) => {
      startTransition(() => {
        setPendingLocale(next);
        router.refresh();
      });
    },
    [router, setPendingLocale],
  );

  const setLocale = useCallback(
    (next: SupportedLocale) => {
      storeLocale(next);
      rerenderIn(next);
    },
    [rerenderIn],
  );

  // Follow a choice made on the User side or in another tab.
  const localeRef = useRef(locale);
  useEffect(() => {
    localeRef.current = locale;
    const sync = () => {
      const stored = readStoredLocale();
      if (stored && stored !== localeRef.current) {
        writeAdminLocaleCookie(stored);
        rerenderIn(stored);
      }
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [locale, rerenderIn]);

  useEffect(() => {
    document.documentElement.lang = locale.toLowerCase();
  }, [locale]);

  return (
    <AdminLocaleContext.Provider value={{ locale, pendingLocale, setLocale }}>
      {children}
    </AdminLocaleContext.Provider>
  );
}

export function useAdminLocale(): AdminLocaleContextValue {
  const value = useContext(AdminLocaleContext);
  if (!value) throw new Error("useAdminLocale must be used inside <AdminLocaleProvider>");
  return value;
}
