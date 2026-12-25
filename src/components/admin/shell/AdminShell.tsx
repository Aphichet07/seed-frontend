import { ADMIN_SHELL_TRANSLATIONS } from "@/i18n/admin/admin-shell.translations";
import type { AdminProfileDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { AdminMobileNav } from "./AdminMobileNav";
import { AdminShellFrame } from "./AdminShellFrame";
import { AdminSidebar } from "./AdminSidebar";
import { AdminSidebarToggle } from "./AdminSidebarToggle";

interface AdminShellProps {
  admin: AdminProfileDto;
  locale: SupportedLocale;
  /** Desktop sidebar closed (from the admin sidebar cookie). */
  sidebarCollapsed: boolean;
  children: React.ReactNode;
}

/**
 * Admin page frame (rendered on the server), shared by every `/admin/*` page.
 *
 * - lg and up: fixed sidebar on the left — 224px open, 72px icon rail when
 *   closed; the round toggle sits on its right edge, on the line under the
 *   brand — content scrolls on the right.
 * - below lg: sticky 56px top bar with a menu button; sidebar opens as a
 *   drawer (AdminMobileNav). The toggle only exists on the desktop rail.
 *
 * Widths follow `data-sidebar` on AdminShellFrame, the only browser-side part
 * of the frame besides the drawer and the nav links' active state.
 */
export function AdminShell({ admin, locale, sidebarCollapsed, children }: AdminShellProps) {
  const t = ADMIN_SHELL_TRANSLATIONS[locale];

  return (
    <AdminShellFrame initialCollapsed={sidebarCollapsed}>
      {/* Desktop rail. The toggle sits on its right edge, centred on the line
          under the brand, so the rail itself clips (width animation) but the
          aside does not. */}
      <aside
        id="admin-sidebar"
        className="fixed inset-y-0 left-0 z-30 hidden w-[224px] border-r border-[var(--color-border-subtle)] bg-[var(--color-primary)] transition-[width] duration-200 ease-out motion-reduce:transition-none lg:block lg:group-data-[sidebar=collapsed]/shell:w-[72px]"
      >
        <div className="h-full overflow-hidden">
          <AdminSidebar admin={admin} t={t} />
        </div>
        <div className="absolute -right-[18px] top-[66px]">
          <AdminSidebarToggle t={t.sidebar} />
        </div>
      </aside>

      {/* Mobile / tablet top bar + drawer */}
      <AdminMobileNav
        brandBadge={t.brand.badge}
        t={t.drawer}
        sidebar={<AdminSidebar admin={admin} t={t} />}
      />

      {/* Page content */}
      <main className="transition-[padding] duration-200 ease-out motion-reduce:transition-none lg:pl-[224px] lg:group-data-[sidebar=collapsed]/shell:pl-[72px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </div>
      </main>
    </AdminShellFrame>
  );
}
