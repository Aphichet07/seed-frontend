import type { AdminCategoryDto } from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { AdminIcon, type AdminIconName } from "../../shell/AdminIcons";
import { getAdminCategoryColor, getAdminCategoryName } from "../utils/admin-category";
import { formatRelativeTime } from "../utils/admin-format";
import { AdminOpenReviewButton } from "./AdminMasterDetail";

/** Copy for the empty review pane (each queue page has its own checklist). */
export interface AdminQueueOverviewCopy {
  title: string;
  description: string;
  waiting: string;
  oldest: string;
  byCategory: string;
  checklistHeading: string;
  checklist: string[];
  /** Button that opens the request waiting longest. */
  start: string;
}

interface QueueRequest {
  projectPublicId: string;
  categorySlug: string;
  /** ISO time the request entered the queue. */
  submittedAt: string;
}

/**
 * What the review pane shows before a request is chosen (rendered on the
 * server; only the start button runs in the browser):
 *
 *   [icon]  Select a request to start reviewing
 *   ┌ Waiting ┐ ┌ Oldest request ┐ ┌ By category ┐
 *   What to check  ✓ … ✓ … ✓ …
 *   [ Review oldest request → ]
 *
 * Numbers cover the whole queue, whatever filter is on.
 */
export function AdminQueueOverview({
  requests,
  categories,
  generatedAt,
  locale,
  icon,
  emptyText,
  t,
}: {
  requests: QueueRequest[];
  categories: AdminCategoryDto[];
  generatedAt: string;
  locale: SupportedLocale;
  icon: AdminIconName;
  /** Shown instead of the overview when the queue is empty. */
  emptyText: string;
  t: AdminQueueOverviewCopy;
}) {
  const oldest = requests.reduce<QueueRequest | null>(
    (current, request) =>
      !current || Date.parse(request.submittedAt) < Date.parse(current.submittedAt)
        ? request
        : current,
    null,
  );
  const perCategory = categories.map((category) => ({
    slug: category.slug,
    name: getAdminCategoryName(category, locale),
    color: getAdminCategoryColor(category.slug),
    count: requests.filter((request) => request.categorySlug === category.slug).length,
  }));

  return (
    <div className="flex flex-1 overflow-y-auto p-6 sm:p-10">
      <div className="m-auto w-full max-w-[480px] text-center">
        <span
          aria-hidden="true"
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] bg-[var(--color-action)]/10 text-[var(--color-action)]"
        >
          <AdminIcon name={icon} className="h-7 w-7" />
        </span>

        {!oldest ? (
          <p className="mt-5 text-[13px] text-[var(--color-text-muted)]">{emptyText}</p>
        ) : (
          <>
            <h2 className="mt-5 text-[18px] font-medium leading-snug">{t.title}</h2>
            <p className="mt-1.5 text-[13px] text-[var(--color-text-muted)]">{t.description}</p>

            {/* Queue at a glance */}
            <dl className="mt-6 grid grid-cols-1 gap-2 text-left sm:grid-cols-3">
              <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-3">
                <dt className="text-[11px] text-[var(--color-text-muted)]">{t.waiting}</dt>
                <dd className="mt-1 text-[22px] font-medium leading-none tabular-nums text-[var(--color-action)]">
                  {requests.length}
                </dd>
              </div>
              <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-3">
                <dt className="text-[11px] text-[var(--color-text-muted)]">{t.oldest}</dt>
                <dd className="mt-1.5 text-[14px] font-medium leading-tight">
                  <time dateTime={oldest.submittedAt}>
                    {formatRelativeTime(oldest.submittedAt, generatedAt, locale)}
                  </time>
                </dd>
              </div>
              <div className="rounded-[12px] border border-[var(--color-border-subtle)] p-3">
                <dt className="text-[11px] text-[var(--color-text-muted)]">{t.byCategory}</dt>
                <dd className="mt-1.5">
                  <ul className="flex flex-wrap gap-x-2.5 gap-y-1 text-[13px] font-medium tabular-nums">
                    {perCategory.map((category) => (
                      <li
                        key={category.slug}
                        title={category.name}
                        className="flex items-center gap-1"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: category.color }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span className="sr-only">{category.name}:</span>
                        {category.count}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            {/* Review checklist for this queue */}
            <div className="mt-3 rounded-[12px] border border-[var(--color-border-subtle)] p-4 text-left">
              <h3 className="text-[12px] font-medium">{t.checklistHeading}</h3>
              <ul className="mt-2.5 space-y-2">
                {t.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/10 text-[var(--color-action)]"
                    >
                      <AdminIcon name="check" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <AdminOpenReviewButton id={oldest.projectPublicId} label={t.start} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
