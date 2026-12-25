"use client";

import type { AdminShellTranslations } from "@/i18n/admin/admin-shell.translations";
import { AdminIcon } from "./AdminIcons";
import { useAdminSidebar } from "./AdminShellFrame";

/** Round open / close button on the desktop sidebar's right edge (window-with-panel icon). */
export function AdminSidebarToggle({ t }: { t: AdminShellTranslations["sidebar"] }) {
  const { collapsed, toggle } = useAdminSidebar();
  const label = collapsed ? t.expand : t.collapse;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-expanded={!collapsed}
      aria-controls="admin-sidebar"
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-primary)] text-[var(--color-text-muted)] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-colors duration-200 hover:border-[var(--color-action)]/40 hover:text-[var(--color-action)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40"
    >
      <AdminIcon name="sidebar" className="h-5 w-5" />
    </button>
  );
}
