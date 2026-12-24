import Link from "next/link";
import type { AdminShellTranslations } from "@/i18n/admin/admin-shell.translations";
import { DESIGN_TOKENS } from "@/styles/design-tokens";
import type { AdminProfileDto } from "@/types/admin/dashboard";
import { AdminNavLinks } from "./AdminNavLinks";
import { ADMIN_NAV_SECTIONS, ADMIN_ROUTES } from "./admin-nav.config";

interface AdminSidebarProps {
  admin: AdminProfileDto;
  t: AdminShellTranslations;
}

/**
 * Sidebar content: brand → grouped nav → signed-in admin card (pinned bottom).
 * Rendered on the server inside the fixed desktop rail and the mobile drawer;
 * only the nav links (active state) run in the browser.
 */
export function AdminSidebar({ admin, t }: AdminSidebarProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-[84px] shrink-0 items-center border-b border-[var(--color-border-subtle)] px-5">
        <Link href={ADMIN_ROUTES.dashboard} className="flex items-center gap-3">
          <img
            src="/assets/admin/logo-seeds.svg"
            alt="SEEDS"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0"
          />
          <span className="flex flex-col leading-tight">
            <span className="w-fit rounded-full border border-[var(--color-secondary)] px-2 py-0.5 text-[11px] font-medium">
              {t.brand.badge}
            </span>
            <span className="mt-1 text-[11px] text-[var(--color-text-muted)]">
              {t.brand.subtitle}
            </span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <AdminNavLinks
        ariaLabel={t.nav.ariaLabel}
        sections={ADMIN_NAV_SECTIONS.map((section) => ({
          heading: t.nav.sections[section.headingKey],
          items: section.items.map((item) => ({
            href: item.href,
            icon: item.icon,
            label: t.nav.items[item.labelKey],
          })),
        }))}
      />

      {/* Signed-in admin */}
      <div className="shrink-0 p-4">
        <div className="flex items-center gap-3 rounded-[14px] border border-[var(--color-border-subtle)] p-3">
          {admin.avatarUrl ? (
            <img
              src={admin.avatarUrl}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              style={{ backgroundColor: DESIGN_TOKENS.colors.surfaceMuted }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[14px] font-medium"
            >
              {admin.displayName.charAt(0)}
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-medium">{admin.displayName}</span>
            <span className="block truncate text-[12px] text-[var(--color-text-muted)]">
              {admin.title}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
