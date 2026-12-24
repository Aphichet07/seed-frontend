import type { AdminProjectApprovalsTranslations } from "@/i18n/admin/admin-project-approvals.translations";
import {
  ADMIN_PROJECT_DESCRIPTION_LIMIT,
  type AdminCategoryDto,
  type AdminProjectApprovalDetailDto,
} from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { AdminDecisionFooter } from "../AdminDecisionFooter";
import { AdminBackButton } from "../AdminMasterDetail";
import { getAdminCategoryColor, getAdminCategoryName } from "../admin-category";
import { fillTemplate, formatCalendarDate, formatClockTime } from "../dashboard/dashboard-format";
import { MediaInspector } from "../funding-requests/MediaInspector";
import { yearOfStudy } from "../users/user-helpers";

interface ProjectApprovalDetailProps {
  request: AdminProjectApprovalDetailDto;
  categories: AdminCategoryDto[];
  generatedAt: string;
  t: AdminProjectApprovalsTranslations;
  locale: SupportedLocale;
}

function SectionHeading({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-[13px] font-medium">{children}</h3>
      {aside && <span className="shrink-0 text-[11px] text-[var(--color-text-muted)]">{aside}</span>}
    </div>
  );
}

/**
 * Credibility review pane (Figma "Project Approvals"), styled like the
 * Funding Requests pane: header → media → description → tools → creator &
 * team → Reject / Publish at the very end. Publish is available straight away
 * (no micro-funding step here).
 *
 * Rendered on the server; the Back link, the media inspector and the
 * Reject / Publish footer are the only browser-side parts.
 */
export function ProjectApprovalDetail({
  request,
  categories,
  generatedAt,
  t,
  locale,
}: ProjectApprovalDetailProps) {
  const category = categories.find((c) => c.slug === request.categorySlug);
  const categoryColor = getAdminCategoryColor(request.categorySlug);
  const { creator } = request;
  const year = yearOfStudy(creator.graduationYear, generatedAt);
  const university = locale === "TH" ? request.universityNameTh : request.universityNameEn;
  const overLimit = request.description.length > ADMIN_PROJECT_DESCRIPTION_LIMIT;

  return (
    <div className="min-h-0 flex-1 space-y-6 p-4 sm:p-6 lg:overflow-y-auto">
      <AdminBackButton label={t.backToQueue} />

      {/* Header */}
      <header>
        <div className="flex items-center justify-between gap-3">
          <span
            style={{ color: categoryColor, borderColor: categoryColor, backgroundColor: `${categoryColor}14` }}
            className="inline-flex h-6 items-center rounded-full border px-2.5 text-[11px] font-medium"
          >
            {category ? getAdminCategoryName(category, locale) : request.categorySlug}
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)]">
            {fillTemplate(t.submitted, {
              date: formatCalendarDate(request.submittedAt, locale),
              time: formatClockTime(request.submittedAt),
            })}
          </span>
        </div>
        <h2 className="mt-3 text-[20px] font-medium leading-tight">{request.title}</h2>
        <p className="mt-1.5 text-[13px] leading-snug text-[var(--color-text-muted)]">{request.tagline}</p>
      </header>

      <MediaInspector media={request.media} t={t.media} />

      <section className="space-y-2">
        <SectionHeading
          aside={
            <span className={overLimit ? "text-[var(--color-status-error)]" : undefined}>
              {fillTemplate(t.details.characters, {
                count: request.description.length,
                limit: ADMIN_PROJECT_DESCRIPTION_LIMIT,
              })}
            </span>
          }
        >
          {t.details.heading}
        </SectionHeading>
        <p className="text-[13px] leading-relaxed">{request.description}</p>
      </section>

      <section className="space-y-2">
        <SectionHeading>{t.tools.heading}</SectionHeading>
        <ul className="flex flex-wrap gap-1.5">
          {request.tools.map((tool) => (
            <li key={tool} className="rounded-full border border-[var(--color-border-subtle)] px-2.5 py-1 text-[12px]">
              {tool}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <SectionHeading>{t.creator.heading}</SectionHeading>
        <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-4">
          <div className="flex min-w-0 items-start gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/10 text-[14px] font-medium text-[var(--color-action)]"
            >
              {request.creatorDisplayName.charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium">{request.creatorDisplayName}</p>
              <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                {university} ({request.universitySlug.toUpperCase()})
              </p>
              <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                {[creator.faculty, year ? fillTemplate(t.creator.year, { year }) : null, creator.city]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--color-border-subtle)] pt-3">
            <span className="text-[12px] text-[var(--color-text-muted)]">
              {fillTemplate(t.creator.teammates, { count: request.teammates.length })}
            </span>
            {request.teammates.length === 0 ? (
              <span className="text-[12px] text-[var(--color-text-muted)]">{t.creator.noTeammates}</span>
            ) : (
              request.teammates.map((mate) => (
                <span
                  key={mate.email}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] px-2.5 py-1 text-[11px]"
                >
                  <span className="font-medium">{mate.displayName}</span>
                  <span className="text-[var(--color-text-muted)]">{mate.email}</span>
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Actions — at the very end of the content, like Funding Requests */}
      <AdminDecisionFooter
        id={request.projectPublicId}
        projectTitle={request.title}
        t={{
          reject: t.actions.reject,
          publish: t.actions.publish,
          published: t.actions.published,
          rejected: t.actions.rejected,
          publishedNote: t.actions.publishedNote,
          rejectedNote: t.actions.rejectedNote,
        }}
      />
    </div>
  );
}
