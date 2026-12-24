import type { AdminUsersTranslations } from "@/i18n/admin/admin-users.translations";
import type { AdminUserDto } from "@/types/admin/users";
import type { SupportedLocale } from "@/types/shared";
import { AdminStatusBadge } from "../AdminStatusBadge";
import { fillTemplate, formatShortRelativeTime } from "../dashboard/dashboard-format";
import { UserStatusSwitch } from "./UserAccountState";
import { BADGE_TONE, userBadge, userWithStatus, yearOfStudy } from "./user-helpers";

/** "KMUTT • Faculty of Science (Year 3)" for students, "email • city" for supporters. */
function subtitle(user: AdminUserDto, generatedAt: string, t: AdminUsersTranslations): string {
  if (user.role === "student") {
    const year = yearOfStudy(user.student.graduationYear, generatedAt);
    const faculty = user.student.faculty ?? "";
    const yearText = year ? ` (${fillTemplate(t.yearShort, { year })})` : "";
    return [user.student.universitySlug.toUpperCase(), `${faculty}${yearText}`.trim()]
      .filter(Boolean)
      .join(" • ");
  }
  return [user.email, user.city].filter(Boolean).join(" • ");
}

function activityLabel(user: AdminUserDto, generatedAt: string, t: AdminUsersTranslations, locale: SupportedLocale) {
  if (user.status === "suspended" && user.suspendedAt) {
    return fillTemplate(t.activity.suspended, {
      time: formatShortRelativeTime(user.suspendedAt, generatedAt, locale),
    });
  }
  if (!user.lastLoginAt) return t.activity.never;
  return fillTemplate(t.activity.active, {
    time: formatShortRelativeTime(user.lastLoginAt, generatedAt, locale),
  });
}

/** Activity time + status badge for one version (active or suspended) of the account. */
function statusParts(user: AdminUserDto, generatedAt: string, t: AdminUsersTranslations, locale: SupportedLocale) {
  const badge = userBadge(user);
  return {
    activity: (
      <span className="shrink-0 text-[10px] tabular-nums text-[var(--color-text-muted)]">
        {activityLabel(user, generatedAt, t, locale)}
      </span>
    ),
    badge: (
      <AdminStatusBadge tone={BADGE_TONE[badge]} dot>
        {t.badges[badge]}
      </AdminStatusBadge>
    ),
  };
}

/**
 * One row of the users list (Figma), rendered on the server:
 * [role ······ active time] / [name ······ status badge] /
 * university · faculty (year) or e-mail · city. AdminMasterDetail wraps it
 * in the shared selectable row. Both the active and the suspended version
 * of the time + badge are prepared here; UserStatusSwitch shows the right one
 * after Suspend / Reactivate.
 */
export function UserListRow({
  user,
  generatedAt,
  t,
  locale,
}: {
  user: AdminUserDto;
  generatedAt: string;
  t: AdminUsersTranslations;
  locale: SupportedLocale;
}) {
  const initiallySuspended = user.status === "suspended";
  const active = statusParts(userWithStatus(user, false, generatedAt), generatedAt, t, locale);
  const suspended = statusParts(userWithStatus(user, true, generatedAt), generatedAt, t, locale);
  const statusProps = { id: user.userPublicId, initiallySuspended };

  return (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <span className="min-w-0 truncate text-[11px] font-medium text-[var(--color-action)]">
          {t.roles[user.role]}
        </span>
        <UserStatusSwitch {...statusProps} active={active.activity} suspended={suspended.activity} />
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-[13px] font-medium">{user.displayName}</p>
        <UserStatusSwitch {...statusProps} active={active.badge} suspended={suspended.badge} />
      </div>
      <p className="mt-0.5 truncate text-[11px] text-[var(--color-text-muted)]">
        {subtitle(user, generatedAt, t)}
      </p>
    </>
  );
}
