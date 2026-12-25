import Link from "next/link";
import type { AdminShellTranslations } from "@/i18n/admin/admin-shell.translations";
import { DESIGN_TOKENS } from "@/styles/design-tokens";
import type { AdminProfileDto } from "@/types/admin/dashboard";
import { AdminLogoutButton } from "./AdminLogoutButton";
import { AdminNavLinks } from "./AdminNavLinks";
import { ADMIN_NAV_SECTIONS, ADMIN_ROUTES } from "./admin-nav.config";

interface AdminSidebarProps {
  admin: AdminProfileDto;
  t: AdminShellTranslations;
}

/**
 * Sidebar content: brand → grouped nav → compact admin card → red Log out.
 * Rendered on the server inside the desktop rail and the mobile drawer (the
 * desktop open / close toggle sits on the rail's edge, see AdminShell).
 *
 * When the desktop rail is closed (`data-sidebar="collapsed"` on the shell,
 * lg and up only) it becomes a 72px icon rail: the brand shows just the logo,
 * section headings and labels become screen-reader-only, the admin card shows
 * just the avatar and Log out just its icon. The drawer (below lg) is never
 * affected.
 */
export function AdminSidebar({ admin, t }: AdminSidebarProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-[84px] shrink-0 items-center border-b border-[var(--color-border-subtle)] px-4 lg:group-data-[sidebar=collapsed]/shell:justify-center lg:group-data-[sidebar=collapsed]/shell:px-0">
        <Link
          href={ADMIN_ROUTES.dashboard}
          aria-label={`SEEDS ${t.brand.badge}`}
          className="flex min-w-0 items-center gap-2.5"
        >
          {/* Same logo file and size as the user-side navbar (46×30, not squashed). */}
          <img
            src="/assets/admin/logo-seeds.svg"
            alt=""
            width={46}
            height={30}
            className="block h-[30px] w-[46px] shrink-0"
          />
          <span className="flex min-w-0 flex-col leading-tight lg:group-data-[sidebar=collapsed]/shell:hidden">
            <span className="w-fit rounded-full border border-[var(--color-secondary)] px-2 py-0.5 text-[11px] font-medium">
              {t.brand.badge}
            </span>
            <span className="mt-1 truncate text-[11px] text-[var(--color-text-muted)]">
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

      {/* Log out, then the signed-in admin underneath */}
      <div className="shrink-0 space-y-2 p-3">
        <AdminLogoutButton label={t.account.logout} />
        <div
          title={`${admin.displayName} · ${admin.title}`}
          className="flex items-center gap-2.5 rounded-[12px] border border-[var(--color-border-subtle)] px-2.5 py-2 lg:group-data-[sidebar=collapsed]/shell:justify-center lg:group-data-[sidebar=collapsed]/shell:border-transparent lg:group-data-[sidebar=collapsed]/shell:p-1"
        >
          {admin.avatarUrl ? (
            <img
              src={admin.avatarUrl}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              style={{ backgroundColor: DESIGN_TOKENS.colors.surfaceMuted }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[12px] font-medium"
            >
              {admin.displayName.charAt(0)}
            </span>
          )}
          <span className="min-w-0 leading-tight lg:group-data-[sidebar=collapsed]/shell:sr-only">
            <span className="block truncate text-[13px] font-medium">{admin.displayName}</span>
            <span className="mt-0.5 block truncate text-[11px] text-[var(--color-text-muted)]">
              {admin.title}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
