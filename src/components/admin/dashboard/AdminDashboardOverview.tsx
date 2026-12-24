import { ADMIN_DASHBOARD_TRANSLATIONS } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminDashboardOverviewDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { ActivityLogCard } from "./ActivityLogCard";
import { CategoryRadarCard } from "./CategoryRadarCard";
import { DashboardHeader } from "./DashboardHeader";
import { PriorityQueueCard } from "./PriorityQueueCard";
import { StatCardsGrid } from "./StatCardsGrid";

/**
 * `/admin` page body, rendered on the server. Picks the EN/TH copy once and
 * hands it to each card; only the counters, the radar chart, the activity
 * log's scroll fade and its "View All" dialog run in the browser.
 *
 *   ┌ Header ──────────────────────────────── [EN] ┐
 *   ├ Stat │ Stat │ Stat │ Stat                    ┤  1 → 2 (sm) → 4 (xl) cols
 *   ├ Radar (5/12) │ Activity log (7/12)          ┤  stacked below lg
 *   └ Priority Action Queue (full width)           ┘  table xl+, cards below
 */
export function AdminDashboardOverview({
  overview,
  locale,
}: {
  overview: AdminDashboardOverviewDto;
  locale: SupportedLocale;
}) {
  const t = ADMIN_DASHBOARD_TRANSLATIONS[locale];

  return (
    <div className="space-y-6 lg:space-y-8">
      <DashboardHeader t={t.header} />

      <StatCardsGrid stats={overview.stats} t={t.stats} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <CategoryRadarCard
          categories={overview.categories}
          t={t.radar}
          locale={locale}
          className="lg:col-span-5"
        />
        <ActivityLogCard
          activities={overview.recentActivity}
          generatedAt={overview.generatedAt}
          t={t.activity}
          locale={locale}
          className="lg:col-span-7"
        />
      </div>

      <PriorityQueueCard
        items={overview.priorityQueue}
        categories={overview.categories}
        generatedAt={overview.generatedAt}
        t={t.queue}
        locale={locale}
      />
    </div>
  );
}
