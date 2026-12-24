import { ADMIN_FUNDING_REQUESTS_TRANSLATIONS } from "@/i18n/admin/admin-funding-requests.translations";
import {
  ADMIN_FUNDING_REJECTION_REASONS,
  type AdminFundingRequestsDto,
} from "@/types/admin/funding-requests";
import type { SupportedLocale } from "@/types/shared";
import { AdminMasterDetail } from "../AdminMasterDetail";
import { AdminPageHeader } from "../AdminPageHeader";
import { AdminReviewProvider } from "../AdminReviewProvider";
import { ApprovalRequestRow } from "../project-approvals/ApprovalRequestList";
import { categoryFilterOptions } from "../project-approvals/CategoryFilterChips";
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
}: {
  queue: AdminFundingRequestsDto;
  locale: SupportedLocale;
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
        header={<AdminPageHeader title={t.title} description={t.description} />}
        filterLabel={t.filterLabel}
        filterOptions={categoryFilterOptions(queue.categories, t.allRequests, locale)}
        sectionLabel={t.queueLabel}
        listLabel={t.listLabel}
        emptyText={t.empty}
        emptyFilterText={t.emptyFilter}
        selectPrompt={t.selectPrompt}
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
