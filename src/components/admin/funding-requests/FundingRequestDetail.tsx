import Image from "next/image";
import type { AdminFundingRequestsTranslations } from "@/i18n/admin/admin-funding-requests.translations";
import type { AdminCategoryDto } from "@/types/admin/project-approvals";
import type { AdminFundingRequestDto } from "@/types/admin/funding-requests";
import type { SupportedLocale } from "@/types/shared";
import { AdminBackButton } from "../shared/review/AdminMasterDetail";
import { getAdminCategoryColor, getAdminCategoryName } from "../shared/utils/admin-category";
import {
  fillTemplate,
  formatCalendarDate,
  formatMinorAmount,
  formatRelativeTime,
} from "../shared/utils/admin-format";
import { AdminIcon } from "../shell/AdminIcons";
import { FundingDecisionPanel } from "./FundingDecisionPanel";
import { EvidenceLinks } from "../shared/review/EvidenceLinks";
import { MediaInspector } from "../shared/review/MediaInspector";

interface FundingRequestDetailProps {
  request: AdminFundingRequestDto;
  categories: AdminCategoryDto[];
  generatedAt: string;
  t: AdminFundingRequestsTranslations;
  locale: SupportedLocale;
}

function SectionHeading({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-[13px] font-medium">{children}</h3>
      {aside && (
        <span className="shrink-0 text-[11px] text-[var(--color-text-muted)]">{aside}</span>
      )}
    </div>
  );
}

/**
 * Review pane for one funding request: one scrollable column that ends with
 * the action footer.
 * Body order: header → media → description → tools → evidence links → creator → funding plan
 * (goal + campaign end date) → milestones, with their total checked against
 * the goal underneath → micro-funding switch → Reject / Publish.
 *
 * Rendered on the server; the Back link, the media inspector and the
 * micro-funding + Reject / Publish panel are the only browser-side parts.
 */
export function FundingRequestDetail({
  request,
  categories,
  generatedAt,
  t,
  locale,
}: FundingRequestDetailProps) {
  const category = categories.find((c) => c.slug === request.categorySlug);
  const categoryColor = getAdminCategoryColor(request.categorySlug);
  const money = (minor: number) => formatMinorAmount(minor, request.funding.currency);
  const milestonesTotal = request.milestones.reduce((sum, m) => sum + m.amountMinor, 0);
  const totalsMatch = milestonesTotal === request.funding.targetMinor;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-6 p-4 sm:p-6 lg:overflow-y-auto">
        <AdminBackButton label={t.backToQueue} />

        {/* Header */}
        <header>
          <div className="flex items-center justify-between gap-3">
            <span
              style={{
                color: categoryColor,
                borderColor: categoryColor,
                backgroundColor: `${categoryColor}14`,
              }}
              className="inline-flex h-6 items-center rounded-full border px-2.5 text-[11px] font-medium"
            >
              {category ? getAdminCategoryName(category, locale) : request.categorySlug}
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)]">
              {fillTemplate(t.submitted, {
                date: formatRelativeTime(request.submittedAt, generatedAt, locale),
              })}
            </span>
          </div>
          <h2 className="mt-3 text-[20px] font-medium leading-tight">{request.title}</h2>
          <p className="mt-1.5 text-[13px] leading-snug text-[var(--color-text-muted)]">
            {request.tagline}
          </p>
        </header>

        <MediaInspector media={request.media} t={t.media} />

        <section className="space-y-2">
          <SectionHeading
            aside={fillTemplate(t.details.characters, {
              count: request.description.length.toLocaleString(),
            })}
          >
            {t.details.heading}
          </SectionHeading>
          <p className="text-[13px] leading-relaxed">{request.description}</p>
        </section>

        <section className="space-y-2">
          <SectionHeading>{t.tools.heading}</SectionHeading>
          <ul className="flex flex-wrap gap-1.5">
            {request.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-[var(--color-border-subtle)] px-2.5 py-1 text-[12px]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <EvidenceLinks links={request.links} t={t.links} />

        <section className="space-y-2">
          <SectionHeading>{t.team.heading}</SectionHeading>
          <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-3">
            <div className="flex min-w-0 items-center gap-3">
              {request.creatorAvatarUrl ? (
                <Image
                  src={request.creatorAvatarUrl}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[14px] font-medium">
                  {request.creatorDisplayName.charAt(0)}
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium">
                  {request.creatorDisplayName}
                  <span className="ml-1.5 font-normal text-[var(--color-text-muted)]">
                    · {t.team.owner}
                  </span>
                </p>
                <p className="truncate text-[12px] text-[var(--color-text-muted)]">
                  {locale === "TH" ? request.universityNameTh : request.universityNameEn}
                </p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[12px]">
                  <AdminIcon
                    name="mail"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]"
                  />
                  {request.creatorEmail}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <SectionHeading>{t.plan.heading}</SectionHeading>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-4">
              <p className="text-[12px] text-[var(--color-text-muted)]">{t.plan.goal}</p>
              <p className="mt-1 text-[24px] font-medium leading-none text-[var(--color-action)] tabular-nums">
                {money(request.funding.targetMinor)}
              </p>
              <p className="mt-2 text-[11px] text-[var(--color-text-muted)]">
                {fillTemplate(t.plan.goalCaption, {
                  amount: money(request.funding.minPledgeMinor),
                })}
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-4">
              <p className="text-[12px] text-[var(--color-text-muted)]">{t.plan.endDate}</p>
              <p className="mt-1 text-[24px] font-medium leading-none text-[var(--color-action)] tabular-nums">
                <time dateTime={request.funding.closesAt}>
                  {formatCalendarDate(request.funding.closesAt, locale).replace(",", "")}
                </time>
              </p>
              <p className="mt-2 text-[11px] text-[var(--color-text-muted)]">
                {t.plan.endDateCaption}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <SectionHeading>{t.milestones.heading}</SectionHeading>
          <ol className="space-y-2">
            {request.milestones.map((milestone, index) => (
              <li
                key={milestone.id}
                className="flex gap-3 rounded-[12px] border border-[var(--color-border-subtle)] p-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-action)]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[var(--color-text-muted)]">
                    {fillTemplate(t.milestones.label, { index: index + 1 })}
                  </p>
                  <p className="text-[13px] font-medium">{milestone.title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[var(--color-text-muted)]">
                    {milestone.description}
                  </p>
                </div>
                <span className="shrink-0 text-[13px] font-medium tabular-nums">
                  {money(milestone.amountMinor)}
                </span>
              </li>
            ))}
          </ol>
          {/* Sum of every milestone budget, checked against the goal (red when they differ) */}
          <div
            className={`flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-[12px] px-4 py-3 text-[13px] ${
              totalsMatch
                ? "bg-[var(--color-action)]/[0.06]"
                : "bg-[var(--color-status-error)]/[0.06] text-[var(--color-status-error)]"
            }`}
          >
            <span className="font-medium">{t.milestones.total}</span>
            <span className="tabular-nums">
              <span className="font-medium">{money(milestonesTotal)}</span>{" "}
              <span className={totalsMatch ? "text-[var(--color-text-muted)]" : undefined}>
                {fillTemplate(t.milestones.ofGoal, { goal: money(request.funding.targetMinor) })}
              </span>
            </span>
            {!totalsMatch && <p className="w-full text-[12px]">{t.milestones.mismatch}</p>}
          </div>
        </section>

        {/* Micro-funding switch, then Reject / Publish at the very end of the content */}
        <FundingDecisionPanel
          id={request.projectPublicId}
          projectTitle={request.title}
          t={{
            microFundingTitle: t.microFunding.title,
            microFundingCaption: fillTemplate(t.microFunding.caption, {
              amount: money(request.funding.minPledgeMinor),
            }),
            reject: t.actions.reject,
            publish: t.actions.publish,
            published: t.actions.published,
            publishedWithFunding: t.actions.publishedWithFunding,
            rejected: t.actions.rejected,
            rejectedNote: t.actions.rejectedNote,
          }}
        />
      </div>
    </div>
  );
}
