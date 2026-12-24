import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminCategoryProjectCountDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { getAdminCategoryColor, getAdminCategoryName } from "../admin-category";
import { CategoryRadarChart, type CategoryRadarDatum } from "./CategoryRadarChart";
import { DashboardCard } from "./DashboardCard";
import { fillTemplate } from "./dashboard-format";

/** Bad API values (negative, NaN, fractional) become a safe whole count. */
function toCount(value: number) {
  return Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
}

interface CategoryRadarCardProps {
  categories: AdminCategoryProjectCountDto[];
  t: AdminDashboardTranslations["radar"];
  locale: SupportedLocale;
  className?: string;
}

/**
 * Radar of submitted projects per category, driven entirely by `categories`:
 * one axis per item (any count ≥ 3, any order) and a scale recomputed from
 * the data, so it follows whatever the backend returns.
 *
 * Rendered on the server: names, colours and count labels are prepared here,
 * and only the chart itself (hover tooltip + intro) runs in the browser.
 * - Dots, legend dots and legend names use each category's design-token colour.
 * - Counts are hidden until a dot or legend item is hovered / focused.
 * - On load the shape grows out from the centre.
 */
export function CategoryRadarCard({ categories, t, locale, className }: CategoryRadarCardProps) {
  const data: CategoryRadarDatum[] = categories.map((category) => {
    const projectCount = toCount(category.projectCount);
    return {
      slug: category.slug,
      name: getAdminCategoryName(category, locale),
      color: getAdminCategoryColor(category.slug),
      projectCount,
      countLabel: fillTemplate(t.projects, { count: projectCount }),
    };
  });

  return (
    <DashboardCard
      title={t.title}
      subtitle={fillTemplate(t.subtitle, { count: data.length })}
      className={className}
    >
      {data.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-[var(--color-text-muted)]">{t.empty}</p>
      ) : (
        <CategoryRadarChart
          data={data}
          ariaLabel={data.map((c) => `${c.name}: ${c.countLabel}`).join(", ")}
        />
      )}
    </DashboardCard>
  );
}
