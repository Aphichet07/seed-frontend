import Image from "next/image";
import type { AdminUsersTranslations } from "@/i18n/admin/admin-users.translations";
import type { AdminCategoryDto } from "@/types/admin/project-approvals";
import type { AdminUserDto, AdminUserProjectStatus } from "@/types/admin/users";
import type { SupportedLocale } from "@/types/shared";
import { AdminBackButton } from "../AdminMasterDetail";
import { AdminStatusBadge, type AdminStatusTone } from "../AdminStatusBadge";
import { getAdminCategoryColor, getAdminCategoryName } from "../admin-category";
import { fillTemplate, formatCalendarDate, formatMinorAmount } from "../dashboard/dashboard-format";
import { AdminIcon } from "../shell/AdminIcons";
import { UserAccountActions } from "./UserAccountState";
import { isOnUniversityDomain, yearOfStudy } from "./user-helpers";

const PROJECT_TONE: Record<AdminUserProjectStatus, AdminStatusTone> = {
  funding_open: "success",
  funding_review: "pending",
  pending_review: "pending",
  draft: "neutral",
};

interface UserDetailProps {
  user: AdminUserDto;
  categories: AdminCategoryDto[];
  generatedAt: string;
  t: AdminUsersTranslations;
  locale: SupportedLocale;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[12px] border border-[var(--color-border-subtle)] p-4 ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[14px] font-medium">{children}</h3>;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] text-[var(--color-text-muted)]">{label}</dt>
      <dd className="mt-1 text-[13px] leading-snug">{value}</dd>
    </div>
  );
}

function CategoryChip({ slug, categories, locale }: { slug: string; categories: AdminCategoryDto[]; locale: SupportedLocale }) {
  const category = categories.find((c) => c.slug === slug);
  const color = getAdminCategoryColor(slug);
  return (
    <span
      style={{ color, borderColor: color }}
      className="inline-flex h-6 items-center whitespace-nowrap rounded-full border px-2.5 text-[11px]"
    >
      {category ? getAdminCategoryName(category, locale) : slug}
    </span>
  );
}

function Avatar({ user }: { user: AdminUserDto }) {
  if (user.avatarUrl) {
    return (
      <Image
        src={user.avatarUrl}
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/10 text-[15px] font-medium text-[var(--color-action)]"
    >
      {user.displayName.charAt(0)}
    </span>
  );
}

/** Pill with a round check/cross in front, as in the Figma's domain check. */
function CheckPill({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] py-0.5 pl-1 pr-2.5 text-[11px] text-[var(--color-text-muted)]">
      <span
        aria-hidden="true"
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[var(--color-primary)] ${
          ok ? "bg-[var(--color-status-success)]" : "bg-[var(--color-status-pending)]"
        }`}
      >
        <AdminIcon name={ok ? "check" : "close"} className="h-2.5 w-2.5" strokeWidth={3} />
      </span>
      <span className="truncate">{children}</span>
    </span>
  );
}

/**
 * Review pane for one user (Figma "Users & Verification"):
 * header → authenticity check → profile details → performance summary →
 * associated projects → account action at the very end of the scroll.
 * Students and supporters share the layout; the fields follow their profile table.
 *
 * Rendered on the server; the Back link and the account action
 * (UserAccountActions) are the only browser-side parts.
 */
export function UserDetail({
  user,
  categories,
  generatedAt,
  t,
  locale,
}: UserDetailProps) {
  const money = (minor: number, currency: string) => formatMinorAmount(minor, currency);
  const notProvided = <span className="text-[var(--color-text-muted)]">{t.profile.notProvided}</span>;

  // --- Authenticity -------------------------------------------------------
  let checkTitle: string;
  let checkOk: boolean;
  let checkText: string;
  if (user.role === "student") {
    const domain = user.student.universityEmailDomain;
    const onDomain = isOnUniversityDomain(user.email, domain);
    checkTitle = t.authenticity.studentTitle;
    checkOk = onDomain && user.student.verifiedAt !== null;
    checkText = !onDomain
      ? t.authenticity.domainMismatch
      : user.student.verifiedAt
        ? fillTemplate(t.authenticity.validDomain, { domain: domain ?? "" })
        : t.authenticity.studentPending;
  } else {
    checkTitle = t.authenticity.supporterTitle;
    checkOk = user.emailVerifiedAt !== null;
    checkText = checkOk ? t.authenticity.emailVerified : t.authenticity.emailUnverified;
  }

  return (
    <div className="min-h-0 flex-1 space-y-6 p-4 sm:p-6 lg:overflow-y-auto">
      <AdminBackButton label={t.backToList} />

      {/* Header */}
      <header className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] pb-5">
        <Avatar user={user} />
        <div className="min-w-0">
          <h2 className="truncate text-[20px] font-medium leading-tight">{user.displayName}</h2>
          <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
            {t.roles[user.role]} •{" "}
            {fillTemplate(t.joined, { date: formatCalendarDate(user.createdAt, locale) })}
          </p>
        </div>
      </header>

      {/* Authenticity */}
      <Card>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-[13px] font-medium">{checkTitle}</h3>
          <CheckPill ok={checkOk}>{checkText}</CheckPill>
        </div>
        <p className="mt-2 break-all text-[12px]">
          <span className="text-[var(--color-text-muted)]">{t.authenticity.email}:</span> {user.email}
        </p>
      </Card>

      {/* Profile details */}
      <section className="space-y-3">
        <SectionHeading>{t.profile.heading}</SectionHeading>
        <Card>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-[1.4fr_1fr]">
            {user.role === "student" ? (
              <>
                <Field
                  label={t.profile.university}
                  value={`${locale === "TH" ? user.student.universityNameTh : user.student.universityNameEn} (${user.student.universitySlug.toUpperCase()})`}
                />
                <Field
                  label={t.profile.academicYear}
                  value={(() => {
                    const year = yearOfStudy(user.student.graduationYear, generatedAt);
                    return year ? fillTemplate(t.profile.yearValue, { year }) : notProvided;
                  })()}
                />
                <Field
                  label={t.profile.facultyMajor}
                  value={
                    [user.student.faculty, user.student.major].filter(Boolean).join(" • ") || notProvided
                  }
                />
              </>
            ) : (
              <>
                <Field label={t.profile.persona} value={t.personas[user.supporter.persona]} />
                <Field
                  label={t.profile.organization}
                  value={
                    [user.supporter.companyName, user.supporter.jobTitle].filter(Boolean).join(" • ") ||
                    notProvided
                  }
                />
              </>
            )}
            <Field label={t.profile.city} value={user.city ?? notProvided} />
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--color-border-subtle)] pt-4">
            <span className="text-[12px] font-medium">{t.profile.interests}</span>
            {user.interestCategorySlugs.length > 0 ? (
              user.interestCategorySlugs.map((slug) => (
                <CategoryChip key={slug} slug={slug} categories={categories} locale={locale} />
              ))
            ) : (
              <span className="text-[12px] text-[var(--color-text-muted)]">{t.profile.noInterests}</span>
            )}
          </div>
        </Card>
      </section>

      {/* Performance */}
      <section className="space-y-3">
        <SectionHeading>{t.performance.heading}</SectionHeading>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(user.role === "student"
            ? [
                { label: t.performance.projectsSubmitted, value: String(user.stats.projectsSubmitted) },
                {
                  label: t.performance.totalRaised,
                  value: money(user.stats.totalRaisedMinor, user.stats.currency),
                  accent: true,
                },
                { label: t.performance.totalBackers, value: user.stats.totalBackers.toLocaleString("en-US") },
              ]
            : [
                { label: t.performance.projectsBacked, value: String(user.stats.projectsBacked) },
                {
                  label: t.performance.totalContributed,
                  value: money(user.stats.totalContributedMinor, user.stats.currency),
                  accent: true,
                },
                { label: t.performance.savedProjects, value: String(user.stats.savedProjects) },
              ]
          ).map((stat) => (
            <li key={stat.label} className="rounded-[12px] border border-[var(--color-border-subtle)] p-4">
              <p className="text-[12px] text-[var(--color-text-muted)]">{stat.label}</p>
              <p
                className={`mt-2 text-[22px] font-medium leading-none tabular-nums ${
                  stat.accent ? "text-[var(--color-action)]" : ""
                }`}
              >
                {stat.value}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section className="space-y-3">
        <SectionHeading>
          {user.role === "student" ? t.projects.ownedHeading : t.projects.backedHeading}
        </SectionHeading>
        {user.role === "student" ? (
          user.projects.length === 0 ? (
            <p className="text-[13px] text-[var(--color-text-muted)]">{t.projects.empty}</p>
          ) : (
            <ul className="space-y-2">
              {user.projects.map((project) => (
                <li key={project.projectPublicId}>
                  <Card>
                    <div className="flex items-start justify-between gap-3">
                      <p className="min-w-0 text-[13px] font-medium leading-snug">{project.title}</p>
                      <AdminStatusBadge tone={PROJECT_TONE[project.status]}>
                        {t.projects.status[project.status]}
                      </AdminStatusBadge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <CategoryChip slug={project.categorySlug} categories={categories} locale={locale} />
                      <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
                        {project.targetMinor
                          ? fillTemplate(t.projects.raised, {
                              amount: money(project.raisedMinor, project.currency),
                              percent: Math.round((project.raisedMinor / project.targetMinor) * 100),
                            })
                          : fillTemplate(t.projects.raisedNoGoal, {
                              amount: money(project.raisedMinor, project.currency),
                            })}
                      </span>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )
        ) : user.backedProjects.length === 0 ? (
          <p className="text-[13px] text-[var(--color-text-muted)]">{t.projects.empty}</p>
        ) : (
          <ul className="space-y-2">
            {user.backedProjects.map((project) => (
              <li key={project.projectPublicId}>
                <Card>
                  <p className="text-[13px] font-medium leading-snug">{project.title}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <CategoryChip slug={project.categorySlug} categories={categories} locale={locale} />
                    <span className="text-[12px] text-[var(--color-text-muted)] tabular-nums">
                      {fillTemplate(t.projects.contributed, {
                        amount: money(project.contributedMinor, project.currency),
                      })}
                    </span>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Account action — at the end of the content, like Funding Requests */}
      <UserAccountActions
        id={user.userPublicId}
        initiallySuspended={user.status === "suspended"}
        confirmTitle={fillTemplate(t.suspendDialog.title, { name: user.displayName })}
        t={{
          suspendedNote: t.actions.suspendedNote,
          reactivate: t.actions.reactivate,
          suspend: t.actions.suspend,
        }}
      />
    </div>
  );
}
