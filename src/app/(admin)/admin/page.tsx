import type { Metadata } from "next";
import { connection } from "next/server";
import { AdminDashboardOverview } from "@/components/admin/dashboard/AdminDashboardOverview";
import { adminDashboardService } from "@/services/admin/admin-dashboard.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Dashboard Overview — SEEDS Admin",
};

export default async function AdminDashboardPage() {
  // Render per request so KPIs and the radar always show live numbers once the
  // service calls the backend (otherwise Next prerenders one snapshot at build).
  await connection();
  const [overview, locale] = await Promise.all([
    adminDashboardService.getOverview(),
    getAdminLocale(),
  ]);
  return <AdminDashboardOverview overview={overview} locale={locale} />;
}
