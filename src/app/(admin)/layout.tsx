import type { Metadata } from "next";
import { AdminAuthGuard } from "@/components/admin/shell/AdminAuthGuard";
import { AdminLocaleProvider } from "@/components/admin/shell/AdminLocaleProvider";
import { AdminShell } from "@/components/admin/shell/AdminShell";
import { ADMIN_SHELL_TRANSLATIONS } from "@/i18n/admin/admin-shell.translations";
import { adminDashboardService } from "@/services/admin/admin-dashboard.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";
import { getAdminSidebarCollapsed } from "@/services/admin/admin-sidebar.server";

export const metadata: Metadata = {
  title: "Admin Dashboard — SEEDS",
  description: "SEEDS Admin & Verification Management Workspace",
  // Tab icon: the existing SEEDS logo, centred in a square (logo-seeds.svg is
  // 42×27 with preserveAspectRatio="none", so used as-is it would stretch).
  icons: { icon: { url: "/assets/admin/favicon-seeds.svg", type: "image/svg+xml" } },
};

/**
 * Layout for every `/admin/*` route: EN/TH state → login gate → sidebar shell → page.
 * Rendered on the server in the admin cookie's language.
 */
export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [admin, locale, sidebarCollapsed] = await Promise.all([
    adminDashboardService.getCurrentAdmin(),
    getAdminLocale(),
    getAdminSidebarCollapsed(),
  ]);
  const t = ADMIN_SHELL_TRANSLATIONS[locale];

  return (
    <AdminLocaleProvider locale={locale}>
      <AdminAuthGuard checkingLabel={t.session.checking} redirectingLabel={t.session.redirecting}>
        <AdminShell admin={admin} locale={locale} sidebarCollapsed={sidebarCollapsed}>
          {children}
        </AdminShell>
      </AdminAuthGuard>
    </AdminLocaleProvider>
  );
}
