"use client";

import { useEffect, useState } from "react";
import type { AdminShellTranslations } from "@/i18n/admin/admin-shell.translations";
import { AdminIcon } from "./AdminIcons";

/** Same width as the desktop rail. */
const SIDEBAR_WIDTH = "w-[224px]";

/**
 * Below lg: sticky 56px top bar with a menu button; the sidebar opens as a
 * drawer. `sidebar` is rendered on the server and passed in, so only the
 * open/close state lives in the browser. Choosing any link closes the drawer.
 */
export function AdminMobileNav({
  brandBadge,
  t,
  sidebar,
}: {
  brandBadge: string;
  t: AdminShellTranslations["drawer"];
  sidebar: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Lock background scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-4 lg:hidden">
        <span className="flex items-center gap-2">
          <img
            src="/assets/admin/logo-seeds.svg"
            alt="SEEDS"
            width={28}
            height={28}
            className="h-7 w-7"
          />
          <span className="text-[14px] font-medium">{brandBadge}</span>
        </span>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label={t.open}
          aria-expanded={drawerOpen}
          aria-controls="admin-drawer"
          className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)]"
        >
          <AdminIcon name="menu" />
        </button>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label={t.close}
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-[var(--color-secondary)]/30"
          />
          <aside
            id="admin-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.dialogLabel}
            onClickCapture={(event) => {
              if ((event.target as Element).closest("a")) setDrawerOpen(false);
            }}
            className={`absolute inset-y-0 left-0 ${SIDEBAR_WIDTH} max-w-[85vw] border-r border-[var(--color-border-subtle)] bg-[var(--color-primary)]`}
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.close}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-[10px]"
            >
              <AdminIcon name="close" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}
    </>
  );
}
