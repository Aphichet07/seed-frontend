import Link from "next/link";
import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type {
  AdminCategoryProjectCountDto,
  AdminPriorityQueueItemDto,
  AdminReviewStage,
} from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";
import { getAdminCategoryColor, getAdminCategoryName } from "../admin-category";
import { AdminIcon } from "../shell/AdminIcons";
import { ADMIN_ROUTES } from "../shell/admin-nav.config";
import { DashboardCard } from "./DashboardCard";
import { formatRelativeTime } from "./dashboard-format";

const STAGE_HREF: Record<AdminReviewStage, string> = {
  credibility: ADMIN_ROUTES.projectApprovals,
  funding: ADMIN_ROUTES.fundingRequests,
};

interface PriorityQueueCardProps {
  items: AdminPriorityQueueItemDto[];
  categories: AdminCategoryProjectCountDto[];
  generatedAt: string;
  t: AdminDashboardTranslations["queue"];
  locale: SupportedLocale;
}

/**
 * Primary CTA in the site's own button language (landing hero "Explore" CTA +
 * /profile "Save Changes"), rebuilt here rather than imported:
 * - action-blue rounded rectangle (8px corners, as in the Figma) with white
 *   text and the soft blue drop shadow,
 * - hover: darker blue (--color-action-hover), lifts 2px, shadow deepens,
 *   a white shimmer sweeps across and the arrow nudges right,
 * - press: settles back and shrinks 2%; reduced motion keeps colours only.
 */
function InspectLink({
  stage,
  label,
  className = "",
}: {
  stage: AdminReviewStage;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={STAGE_HREF[stage]}
      className={`group relative inline-flex h-9 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-[8px] bg-[var(--color-action)] pl-4 pr-3.5 text-[12px] font-medium text-[var(--color-primary)] shadow-[0_8px_18px_-8px_rgba(29,108,226,0.55)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-action-hover)] hover:shadow-[0_12px_24px_-10px_rgba(29,108,226,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-[45%] after:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.28)_50%,transparent_100%)] after:content-[''] after:[transform:translateX(-120%)_skewX(-18deg)] hover:after:[transform:translateX(260%)_skewX(-18deg)] hover:after:transition-transform hover:after:duration-[850ms] hover:after:ease-[ease] motion-reduce:after:hidden ${className}`}
    >
      {label}
      <AdminIcon
        name="arrowRight"
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}

/** Category name in its design-token colour. */
function CategoryName({
  slug,
  names,
}: {
  slug: string;
  names: Map<string, string>;
}) {
  return (
    <span className="font-medium" style={{ color: getAdminCategoryColor(slug) }}>
      {names.get(slug) ?? slug}
    </span>
  );
}

/**
 * Newest credibility / funding submissions.
 * xl and up: 5-column table. Below xl: stacked cards (2 per row from sm).
 */
export function PriorityQueueCard({
  items,
  categories,
  generatedAt,
  t,
  locale,
}: PriorityQueueCardProps) {
  const categoryNames = new Map<string, string>(
    categories.map((c) => [c.slug, getAdminCategoryName(c, locale)])
  );
  const university = (item: AdminPriorityQueueItemDto) =>
    locale === "TH" ? item.universityNameTh : item.universityNameEn;

  return (
    <DashboardCard title={t.title} subtitle={t.subtitle}>
      {items.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-[var(--color-text-muted)]">{t.empty}</p>
      ) : (
        <>
          {/* xl+ : table */}
          <div className="hidden xl:block">
            <table className="w-full table-fixed border-collapse text-left">
              <colgroup>
                <col />
                <col className="w-[18%]" />
                <col className="w-[14%]" />
                <col className="w-[14%]" />
                <col className="w-[180px]" />
              </colgroup>
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)] text-[12px] text-[var(--color-text-muted)]">
                  <th scope="col" className="py-2 pr-4 font-normal">{t.columns.project}</th>
                  <th scope="col" className="py-2 pr-4 font-normal">{t.columns.category}</th>
                  <th scope="col" className="py-2 pr-4 font-normal">{t.columns.stage}</th>
                  <th scope="col" className="py-2 pr-4 font-normal">{t.columns.submitted}</th>
                  <th scope="col" className="py-2 text-center font-normal">{t.columns.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {items.map((item) => (
                  <tr key={item.projectPublicId} className="align-middle">
                    <td className="py-3 pr-4">
                      <p className="truncate text-[14px] font-medium" title={item.title}>{item.title}</p>
                      <p className="mt-0.5 truncate text-[12px] text-[var(--color-text-muted)]">
                        {item.creatorDisplayName} · {university(item)}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-[13px]">
                      <CategoryName slug={item.categorySlug} names={categoryNames} />
                    </td>
                    <td className="py-3 pr-4 text-[13px]">{t.stages[item.reviewStage]}</td>
                    <td className="py-3 pr-4 text-[13px] tabular-nums">
                      <time dateTime={item.submittedAt}>
                        {formatRelativeTime(item.submittedAt, generatedAt, locale)}
                      </time>
                    </td>
                    <td className="py-3 text-center">
                      <InspectLink stage={item.reviewStage} label={t.inspect} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* < xl : stacked cards */}
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:hidden">
            {items.map((item) => (
              <li
                key={item.projectPublicId}
                className="flex flex-col rounded-[12px] border border-[var(--color-border-subtle)] p-4"
              >
                <p className="text-[14px] font-medium leading-snug">{item.title}</p>
                <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                  {item.creatorDisplayName} · {university(item)}
                </p>
                <dl className="mb-4 mt-3 grid grid-cols-3 gap-2 text-[12px]">
                  <div>
                    <dt className="text-[var(--color-text-muted)]">{t.columns.category}</dt>
                    <dd className="mt-0.5">
                      <CategoryName slug={item.categorySlug} names={categoryNames} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-text-muted)]">{t.columns.stage}</dt>
                    <dd className="mt-0.5">{t.stages[item.reviewStage]}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-text-muted)]">{t.columns.submitted}</dt>
                    <dd className="mt-0.5 tabular-nums">
                      {formatRelativeTime(item.submittedAt, generatedAt, locale)}
                    </dd>
                  </div>
                </dl>
                <InspectLink stage={item.reviewStage} label={t.inspect} className="mt-auto w-full" />
              </li>
            ))}
          </ul>
        </>
      )}
    </DashboardCard>
  );
}
