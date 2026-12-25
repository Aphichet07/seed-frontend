import { ADMIN_FUNDING_REQUESTS_TRANSLATIONS } from "@/i18n/admin/admin-funding-requests.translations";
import {
  ADMIN_FUNDING_REJECTION_REASONS,
  type AdminFundingRequestsDto,
} from "@/types/admin/funding-requests";
import type { SupportedLocale } from "@/types/shared";
import { AdminMasterDetail } from "../shared/review/AdminMasterDetail";
import { AdminQueueOverview } from "../shared/review/AdminQueueOverview";
import { AdminPageHeader } from "../shared/ui/AdminPageHeader";
import { AdminReviewProvider } from "../shared/review/AdminReviewProvider";
import { ApprovalRequestRow } from "../shared/review/ApprovalRequestRow";
import { categoryFilterOptions } from "../shared/review/category-filter";
import { FundingRequestDetail } from "./FundingRequestDetail";

/**
 * `/admin/funding-requests` page body — same header/alignment as the
 * dashboard, then a master–detail panel (AdminMasterDetail):
 *
 *   ┌ Header ─────────────────────────────────────────── [EN] ┐
 *   ├ [All] [Science] [Art] [Film] [Game]                      ┤
 *   ├ Queue cards (300–360px) │ Review pane (scrolls) + actions ┤  lg+
 *   └───────────────────────────────────────────────────────────┘
 *
 * Rendered on the server in the admin's language: header, rows and review
 * panes arrive as finished output. Below lg the queue shows first; choosing
 * a card swaps it for the pane (with a "Back to queue" link). Decisions are
 * kept in memory only (mock).
 */
export function FundingRequestsView({
  queue,
  locale,
  initialId = null,
}: {
  queue: AdminFundingRequestsDto;
  locale: SupportedLocale;
  /** Review to open on arrival (`?id=`), e.g. from the Overview's Review button. */
  initialId?: string | null;
}) {
  const t = ADMIN_FUNDING_REQUESTS_TRANSLATIONS[locale];

  return (
    <AdminReviewProvider
      rejectCopy={t.rejectDialog}
      rejectReasons={ADMIN_FUNDING_REJECTION_REASONS.map((key) => ({
        key,
        label: t.rejectDialog.reasons[key],
      }))}
    >
      <AdminMasterDetail
        header={<AdminPageHeader title={t.title} />}
        filterLabel={t.filterLabel}
        filterOptions={categoryFilterOptions(queue.categories, t.allRequests, locale)}
        sectionLabel={t.queueLabel}
        listLabel={t.listLabel}
        emptyText={t.empty}
        emptyFilterText={t.emptyFilter}
        initialSelectedId={initialId}
        placeholder={
          <AdminQueueOverview
            requests={queue.requests}
            categories={queue.categories}
            generatedAt={queue.generatedAt}
            locale={locale}
            icon="fundingRequests"
            emptyText={t.empty}
            t={t.overview}
          />
        }
        items={queue.requests.map((request) => ({
          id: request.projectPublicId,
          group: request.categorySlug,
          row: (
            <ApprovalRequestRow
              request={request}
              categories={queue.categories}
              generatedAt={queue.generatedAt}
              locale={locale}
            />
          ),
          detail: (
            <FundingRequestDetail
              request={request}
              categories={queue.categories}
              generatedAt={queue.generatedAt}
              t={t}
              locale={locale}
            />
          ),
        }))}
      />
    </AdminReviewProvider>
  );
}
