import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminCategoryProjectCountDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { getAdminCategoryColor, getAdminCategoryName } from "../shared/utils/admin-category";
import { CategoryRadarChart, type CategoryRadarDatum } from "./CategoryRadarChart";
import { DashboardCard } from "./DashboardCard";
import { fillTemplate } from "../shared/utils/admin-format";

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
 * One radar at a time, chosen with a switch on top — submitted projects
 * (blue), pending credibility reviews (red), pending funding requests
 * (yellow) — driven entirely by
 * `categories`: one axis per item (any count ≥ 3, any order) and each radar
 * with its own scale recomputed from the data.
 * - Below it the category legend; hovering a category shows its count.
 *
 * Rendered on the server: names, colours and labels are prepared here, and
 * only the charts (hover tooltips + intro) run in the browser.
 */
export function CategoryRadarCard({ categories, t, locale, className }: CategoryRadarCardProps) {
  const data: CategoryRadarDatum[] = categories.map((category) => {
    const submitted = toCount(category.projectCount);
    const credibility = toCount(category.pendingCredibilityCount);
    const funding = toCount(category.pendingFundingCount);
    return {
      slug: category.slug,
      name: getAdminCategoryName(category, locale),
      color: getAdminCategoryColor(category.slug),
      submitted,
      credibility,
      funding,
      countLabels: {
        submitted: fillTemplate(t.projects, { count: submitted }),
        credibility: fillTemplate(t.projects, { count: credibility }),
        funding: fillTemplate(t.projects, { count: funding }),
      },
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
          seriesLabels={t.series}
          switchLabel={t.switchLabel}
          legendLabel={t.legendLabel}
        />
      )}
    </DashboardCard>
  );
}
