"use client";

import { LanguageSwitcher } from "@/components/user/shared/LanguageSwitcher";
import { useAdminLocale } from "./AdminLocaleProvider";

/** The app's shared EN/TH switcher, wired to the admin locale state. */
export function AdminLocaleSwitch({ className = "" }: { className?: string }) {
  const { pendingLocale, setLocale } = useAdminLocale();
  return (
    <div className={`shrink-0 ${className}`}>
      <LanguageSwitcher locale={pendingLocale} onLocaleChange={setLocale} />
    </div>
  );
}
