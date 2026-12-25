import type { AdminCategoryDto } from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { ADMIN_FILTER_ALL, type AdminFilterChipOption } from "../ui/AdminFilterChips";
import { getAdminCategoryColor, getAdminCategoryName } from "../utils/admin-category";

/**
 * "All Requests" + one chip per category (built from data, so new categories
 * appear automatically), each in its design-token colour. Prepared on the
 * server for AdminMasterDetail's filter (AdminFilterChips, landing-page pill
 * style). Shared by Project Approvals and Funding Requests.
 */
export function categoryFilterOptions(
  categories: AdminCategoryDto[],
  allLabel: string,
  locale: SupportedLocale,
): AdminFilterChipOption<string>[] {
  return [
    { key: ADMIN_FILTER_ALL, label: allLabel },
    ...categories.map((category) => ({
      key: category.slug,
      label: getAdminCategoryName(category, locale),
      color: getAdminCategoryColor(category.slug),
    })),
  ];
}
