import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminModerationActivityDto } from "@/types/admin/dashboard";
import { fillTemplate, formatMinorAmount } from "../utils/admin-format";

/** Entry wording (action names, reasons) — shared by the dashboard card and `/admin/log`. */
export type AdminActivityCopy = AdminDashboardTranslations["activity"];

/**
 * Columns the activity lists (an <ol>) must use so every row's date and time
 * line up: the entry, then date / time. Rows span them with subgrid.
 */
export const ADMIN_ACTIVITY_TABLE_COLUMNS =
  "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2";

/** The sentence under the action name, built from the entry's codes and amounts. */
export function describeAdminActivity(activity: AdminModerationActivityDto, t: AdminActivityCopy): string {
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

/**
 * One moderation log entry (rendered on the server): action + detail on the
 * left, the time on the right. Used by the dashboard's activity card and the
 * Log page.
 *
 * - `time` as text ("2h ago"): a simple flex row (dashboard card).
 * - `time` as { date, time } (Log page): the row joins the list's columns
 *   (ADMIN_ACTIVITY_TABLE_COLUMNS, CSS subgrid), so the date and the time
 *   start at the same place on every row even though the font's digits
 *   are not all the same width. `actor` ("by Apichet C.") sits under the time.
 */
export function AdminActivityRow({
  activity,
  t,
  time,
  actor,
  className = "",
}: {
  activity: AdminModerationActivityDto;
  t: AdminActivityCopy;
  time: string | { date: string; time: string };
  /** Who made the decision, already worded ("by Apichet C."). */
  actor?: string;
  className?: string;
}) {
  const entry = (
    <div className="min-w-0">
      <p className="text-[13px] font-medium">{t.actions[activity.action]}</p>
      <p className="mt-0.5 text-[13px] leading-snug">
        {describeAdminActivity(activity, t)} — &ldquo;{activity.projectTitle}&rdquo;
      </p>
    </div>
  );

  if (typeof time === "string") {
    return (
      <li className={`flex items-start justify-between gap-4 py-3 ${className}`}>
        {entry}
        <time
          dateTime={activity.occurredAt}
          className="shrink-0 pt-0.5 text-[12px] tabular-nums text-[var(--color-text-muted)]"
        >
          {time}
        </time>
      </li>
    );
  }

  return (
    <li className={`col-span-3 grid grid-cols-subgrid items-start py-3 ${className}`}>
      <div className="min-w-0 pr-2.5">{entry}</div>
      <div className="col-span-2 grid grid-cols-subgrid pt-0.5 text-[12px] text-[var(--color-text-muted)]">
        <time dateTime={activity.occurredAt} className="col-span-2 grid grid-cols-subgrid tabular-nums">
          <span>{time.date}</span>
          <span>{time.time}</span>
        </time>
        {actor && <p className="col-span-2 mt-1 truncate">{actor}</p>}
      </div>
    </li>
  );
}
