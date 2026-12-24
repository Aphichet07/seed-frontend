"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminIcon, type AdminIconName } from "./AdminIcons";
import { isAdminNavItemActive } from "./admin-nav.config";

export interface AdminNavLinkSection {
  heading: string;
  items: { href: string; label: string; icon: AdminIconName }[];
}

/**
 * Sidebar navigation. The only part of the sidebar that runs in the browser:
 * it needs the current path to mark the active link. Labels arrive already
 * translated from the server.
 */
export function AdminNavLinks({
  sections,
  ariaLabel,
}: {
  sections: AdminNavLinkSection[];
  ariaLabel: string;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={ariaLabel} className="flex-1 overflow-y-auto px-3 py-5">
      {sections.map((section) => (
        <div key={section.heading} className="mb-5 last:mb-0">
          <p className="px-3 pb-2 text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
            {section.heading}
          </p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active = isAdminNavItemActive(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] transition-colors duration-200 ${
                      active
                        ? "bg-[var(--color-action)]/10 font-medium text-[var(--color-action)]"
                        : "text-[var(--color-secondary)] hover:bg-[var(--color-action)]/10 hover:text-[var(--color-action)]"
                    }`}
                  >
                    <AdminIcon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
