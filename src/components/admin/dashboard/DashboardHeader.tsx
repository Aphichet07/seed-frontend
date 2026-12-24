import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import { AdminPageHeader } from "../AdminPageHeader";

/**
 * `/admin` title block — copy only; layout comes from the shared AdminPageHeader.
 * Title + description slide up from below on load / refresh (landing hero timing).
 */
export function DashboardHeader({ t }: { t: AdminDashboardTranslations["header"] }) {
  return <AdminPageHeader title={t.title} description={t.description} animateIn />;
}
