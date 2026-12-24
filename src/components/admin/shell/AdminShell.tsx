import { ADMIN_SHELL_TRANSLATIONS } from "@/i18n/admin/admin-shell.translations";
import type { AdminProfileDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { AdminMobileNav } from "./AdminMobileNav";
import { AdminSidebar } from "./AdminSidebar";

interface AdminShellProps {
  admin: AdminProfileDto;
  locale: SupportedLocale;
  children: React.ReactNode;
}

/**
 * Admin page frame (rendered on the server).
 *
 * - lg and up: fixed 248px sidebar on the left, content scrolls on the right.
 * - below lg: sticky 56px top bar with a menu button; sidebar opens as a drawer
 *   (AdminMobileNav — the only browser-side part of the frame besides the
 *   nav links' active state).
 */
export function AdminShell({ admin, locale, children }: AdminShellProps) {
  const t = ADMIN_SHELL_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen bg-[var(--color-primary)] text-[var(--color-secondary)]">
      {/* Desktop rail */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] border-r border-[var(--color-border-subtle)] bg-[var(--color-primary)] lg:block">
        <AdminSidebar admin={admin} t={t} />
      </aside>

      {/* Mobile / tablet top bar + drawer */}
      <AdminMobileNav
        brandBadge={t.brand.badge}
        t={t.drawer}
        sidebar={<AdminSidebar admin={admin} t={t} />}
      />

      {/* Page content */}
      <main className="lg:pl-[248px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
