import { ADMIN_DASHBOARD_TRANSLATIONS } from "@/i18n/admin/admin-dashboard.translations";
import { ADMIN_LOGS_TRANSLATIONS } from "@/i18n/admin/admin-logs.translations";
import type { AdminModerationActivityDto, AdminModerationLogDto } from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { AdminActivityRow, describeAdminActivity } from "../shared/ui/AdminActivityRow";
import { ADMIN_FILTER_ALL } from "../shared/ui/AdminFilterChips";
import { AdminPageHeader } from "../shared/ui/AdminPageHeader";
import { fillTemplate, formatLogTimestamp } from "../shared/utils/admin-format";
import { ModerationLogList, type ModerationLogEntry } from "./ModerationLogList";

const ACTIONS: AdminModerationActivityDto["action"][] = [
  "approved_project",
  "approved_funding",
  "rejected_project",
  "rejected_funding",
];

/**
 * `/admin/log` (rendered on the server): header, then every moderation entry
 * in one list, newest first, with an action filter. No day groups: each row
 * carries its own date and time on the right ("22 Dec 2026 · 14:05"), lined
 * up in columns on every row, and the admin who made the decision under it
 * ("by Apichet C."). Rows use the same wording as the dashboard's activity card.
 */
export function LogsView({ log, locale }: { log: AdminModerationLogDto; locale: SupportedLocale }) {
  const t = ADMIN_LOGS_TRANSLATIONS[locale];
  const activityT = ADMIN_DASHBOARD_TRANSLATIONS[locale].activity;

  const entries: ModerationLogEntry[] = log.entries.map((entry) => {
    const stamp = formatLogTimestamp(entry.occurredAt, locale);
    return {
    id: entry.id,
    action: entry.action,
    searchText: [
      activityT.actions[entry.action],
      describeAdminActivity(entry, activityT),
      entry.projectTitle,
      entry.adminDisplayName,
      stamp.date,
      stamp.time,
    ].join(" "),
    row: (
      <AdminActivityRow
        activity={entry}
        t={activityT}
        time={stamp}
        actor={fillTemplate(t.by, { name: entry.adminDisplayName })}
        className="px-1"
      />
    ),
    };
  });

  const countFor = (action?: string) =>
    fillTemplate(t.count, {
      count: action ? log.entries.filter((e) => e.action === action).length : log.entries.length,
    });

  return (
    <div className="space-y-6 sm:space-y-8">
      <AdminPageHeader title={t.title} />
      <ModerationLogList
        entries={entries}
        filterLabel={t.filterLabel}
        filterOptions={[
          { key: ADMIN_FILTER_ALL, label: t.all },
          ...ACTIONS.map((action) => ({ key: action, label: activityT.actions[action] })),
        ]}
        countLabels={Object.fromEntries([
          [ADMIN_FILTER_ALL, countFor()],
          ...ACTIONS.map((action) => [action, countFor(action)]),
        ])}
        listLabel={t.listLabel}
        emptyText={t.empty}
        emptyFilterText={t.emptyFilter}
        search={t.search}
      />
    </div>
  );
}
