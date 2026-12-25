import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import { AdminPageHeader } from "../shared/ui/AdminPageHeader";

/**
 * `/admin` title block — copy only; layout comes from the shared AdminPageHeader.
 * Title only (no description line), no entrance animation.
 */
export function DashboardHeader({ t }: { t: AdminDashboardTranslations["header"] }) {
  return <AdminPageHeader title={t.title} />;
}
