import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminModerationActivityDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { AdminScrollFadeArea } from "../AdminScrollFadeArea";
import { ActivityLogViewAll } from "./ActivityLogViewAll";
import { DashboardCard } from "./DashboardCard";
import {
  bangkokDayKey,
  fillTemplate,
  formatActivityTime,
  formatClockTime,
  formatDayLabel,
  formatMinorAmount,
} from "./dashboard-format";

type ActivityTranslations = AdminDashboardTranslations["activity"];

function describe(activity: AdminModerationActivityDto, t: ActivityTranslations): string {
  switch (activity.action) {
    case "approved_project":
      return t.approvedProjectDetail;
    case "approved_funding":
      return fillTemplate(t.approvedFundingDetail, {
        amount: formatMinorAmount(activity.targetMinor, activity.currency),
      });
    case "rejected_project":
    case "rejected_funding":
      return t.reasons[activity.reason];
  }
}

/** One log entry: action + detail on the left, a time label on the right. */
function ActivityRow({
  activity,
  t,
  time,
  className = "",
}: {
  activity: AdminModerationActivityDto;
  t: ActivityTranslations;
  time: string;
  className?: string;
}) {
  return (
    <li className={`flex items-start justify-between gap-4 py-3 ${className}`}>
      <div className="min-w-0">
        <p className="text-[13px] font-medium">{t.actions[activity.action]}</p>
        <p className="mt-0.5 text-[13px] leading-snug">
          {describe(activity, t)} — &ldquo;{activity.projectTitle}&rdquo;
        </p>
      </div>
      <time
        dateTime={activity.occurredAt}
        className="shrink-0 pt-0.5 text-[12px] tabular-nums text-[var(--color-text-muted)]"
      >
        {time}
      </time>
    </li>
  );
}

interface ActivityLogCardProps {
  activities: AdminModerationActivityDto[];
  generatedAt: string;
  t: ActivityTranslations;
  locale: SupportedLocale;
  className?: string;
}

/**
 * Latest moderation events in a scroll area of its own (rendered on the server):
 * - lg+: fills whatever height the row gives it (set by the radar card), so
 *   a long log never makes the card taller; below lg it is 320px tall. (min-h,
 *   not h: the body is `flex-1`, whose 0 basis would override a plain height.)
 * - Scrollbar hidden; rows cut by the top/bottom edge fade out softly
 *   (AdminScrollFadeArea — the only browser-side part besides "View All").
 * - Nothing can spill outside the card (absolute scroller inside a relative body).
 * - "View All" opens the full log in a dialog, grouped by day.
 */
export function ActivityLogCard({ activities, generatedAt, t, locale, className }: ActivityLogCardProps) {
  return (
    <DashboardCard
      title={t.title}
      subtitle={t.subtitle}
      className={className}
      bodyClassName="relative min-h-[320px] lg:min-h-[240px]"
      action={
        <ActivityLogViewAll
          label={t.viewAll}
          disabled={activities.length === 0}
          dialogTitle={t.allTitle}
          dialogSubtitle={fillTemplate(t.allSubtitle, { count: activities.length })}
          closeLabel={t.close}
        >
          <ActivityLogByDay activities={activities} generatedAt={generatedAt} t={t} locale={locale} />
        </ActivityLogViewAll>
      }
    >
      {activities.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-[var(--color-text-muted)]">{t.empty}</p>
      ) : (
        <AdminScrollFadeArea
          label={t.scrollAreaLabel}
          className="absolute inset-0 rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]"
        >
          <ol className="divide-y divide-[var(--color-border-subtle)]">
            {activities.map((activity) => (
              <ActivityRow
                key={activity.id}
                activity={activity}
                t={t}
                time={formatActivityTime(activity.occurredAt, generatedAt, locale)}
                className="first:pt-0 last:pb-0"
              />
            ))}
          </ol>
        </AdminScrollFadeArea>
      )}
    </DashboardCard>
  );
}

/** Full audit trail, newest first, under "Today" / "Yesterday" / date headings. */
function ActivityLogByDay({
  activities,
  generatedAt,
  t,
  locale,
}: Omit<ActivityLogCardProps, "className">) {
  const groups: { key: string; label: string; items: AdminModerationActivityDto[] }[] = [];
  for (const activity of activities) {
    const key = bangkokDayKey(activity.occurredAt);
    const last = groups[groups.length - 1];
    if (last?.key === key) last.items.push(activity);
    else
      groups.push({
        key,
        label: formatDayLabel(activity.occurredAt, generatedAt, locale),
        items: [activity],
      });
  }

  return (
    <div className="mt-4 space-y-5">
      {groups.map((group) => (
        <section key={group.key} aria-label={group.label}>
          <h3 className="border-b border-[var(--color-border-subtle)] pb-2 text-[12px] font-medium text-[var(--color-text-muted)]">
            {group.label}
          </h3>
          <ol className="divide-y divide-[var(--color-border-subtle)]">
            {group.items.map((activity) => (
              <ActivityRow
                key={activity.id}
                activity={activity}
                t={t}
                time={formatClockTime(activity.occurredAt)}
              />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
