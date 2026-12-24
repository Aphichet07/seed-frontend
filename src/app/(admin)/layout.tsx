import type { Metadata } from "next";
import { AdminAuthGuard } from "@/components/admin/shell/AdminAuthGuard";
import { AdminLocaleProvider } from "@/components/admin/shell/AdminLocaleProvider";
import { AdminShell } from "@/components/admin/shell/AdminShell";
import { ADMIN_SHELL_TRANSLATIONS } from "@/i18n/admin/admin-shell.translations";
import { adminDashboardService } from "@/services/admin/admin-dashboard.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Admin Dashboard — SEEDS",
  description: "SEEDS Admin & Verification Management Workspace",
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
  const [admin, locale] = await Promise.all([
    adminDashboardService.getCurrentAdmin(),
    getAdminLocale(),
  ]);
  const t = ADMIN_SHELL_TRANSLATIONS[locale];

  return (
    <AdminLocaleProvider locale={locale}>
      <AdminAuthGuard checkingLabel={t.session.checking} redirectingLabel={t.session.redirecting}>
        <AdminShell admin={admin} locale={locale}>
          {children}
        </AdminShell>
      </AdminAuthGuard>
    </AdminLocaleProvider>
  );
}
