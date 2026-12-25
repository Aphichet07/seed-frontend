import Link from "next/link";
import type { AdminModerationActivityDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import {
  ADMIN_ACTIVITY_TABLE_COLUMNS,
  AdminActivityRow,
  type AdminActivityCopy,
} from "../shared/ui/AdminActivityRow";
import { AdminScrollFadeArea } from "../shared/ui/AdminScrollFadeArea";
import { formatLogTimestamp } from "../shared/utils/admin-format";
import { AdminIcon } from "../shell/AdminIcons";
import { ADMIN_ROUTES } from "../shell/admin-nav.config";
import { DashboardCard } from "./DashboardCard";

interface ActivityLogCardProps {
  activities: AdminModerationActivityDto[];
  t: AdminActivityCopy;
  locale: SupportedLocale;
  className?: string;
}

/**
 * Latest moderation events in a scroll area of its own (rendered on the server):
 * - lg+: fills whatever height the row gives it (set by the radar card), so
 *   a long log never makes the card taller; below lg it is 320px tall. (min-h,
 *   not h: the body is `flex-1`, whose 0 basis would override a plain height.)
 * - Scrollbar hidden; rows cut by the top/bottom edge fade out softly
 *   (AdminScrollFadeArea — the only browser-side part of the card).
 * - Nothing can spill outside the card (absolute scroller inside a relative body).
 * - Each row shows its full date and time like the Log page ("22 Dec 2026 ·
 *   14:05", Bangkok time), lined up in columns on every row.
 * - "View All" goes to the full log page (`/admin/log`, also in the sidebar).
 */
export function ActivityLogCard({
  activities,
  t,
  locale,
  className,
}: ActivityLogCardProps) {
  return (
    <DashboardCard
      title={t.title}
      subtitle={t.subtitle}
      className={className}
      bodyClassName="relative min-h-[320px] lg:min-h-[240px]"
      action={
        <Link
          href={ADMIN_ROUTES.logs}
          className="group inline-flex items-center gap-1 text-[12px] font-medium text-[var(--color-action)] hover:text-[var(--color-action-hover)] focus-visible:outline-none focus-visible:underline"
        >
          {t.viewAll}
          <AdminIcon
            name="arrowRight"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      }
    >
      {activities.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-[var(--color-text-muted)]">{t.empty}</p>
      ) : (
        <AdminScrollFadeArea
          label={t.scrollAreaLabel}
          className="absolute inset-0 rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]"
        >
          <ol className={`${ADMIN_ACTIVITY_TABLE_COLUMNS} divide-y divide-[var(--color-border-subtle)]`}>
            {activities.map((activity) => (
              <AdminActivityRow
                key={activity.id}
                activity={activity}
                t={t}
                time={formatLogTimestamp(activity.occurredAt, locale)}
                className="first:pt-0 last:pb-0"
              />
            ))}
          </ol>
        </AdminScrollFadeArea>
      )}
    </DashboardCard>
  );
}
