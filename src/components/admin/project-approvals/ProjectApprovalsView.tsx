import { ADMIN_PROJECT_APPROVALS_TRANSLATIONS } from "@/i18n/admin/admin-project-approvals.translations";
import {
  ADMIN_PROJECT_REJECTION_REASONS,
  type AdminProjectApprovalsDto,
} from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { AdminMasterDetail } from "../shared/review/AdminMasterDetail";
import { AdminQueueOverview } from "../shared/review/AdminQueueOverview";
import { AdminPageHeader } from "../shared/ui/AdminPageHeader";
import { AdminReviewProvider } from "../shared/review/AdminReviewProvider";
import { ApprovalRequestRow } from "../shared/review/ApprovalRequestRow";
import { categoryFilterOptions } from "../shared/review/category-filter";
import { ProjectApprovalDetail } from "./ProjectApprovalDetail";

/**
 * `/admin/project-approvals` page body — same frame, filter and behaviour as
 * Funding Requests (AdminMasterDetail):
 *
 *   ┌ Header ─────────────────────────────────────────── [EN] ┐
 *   ├ [All] [Science] [Art] [Film] [Game]   (clickable filter) ┤
 *   ├ Request list (300–360px) │ Review pane (scrolls)         ┤  lg+
 *   └───────────────────────────────────────────────────────────┘
 *
 * Rendered on the server in the admin's language: header, rows and review
 * panes arrive as finished output. Publish works right away (no
 * micro-funding step). Decisions are kept in memory only (mock).
 */
export function ProjectApprovalsView({
  queue,
  locale,
  initialId = null,
}: {
  queue: AdminProjectApprovalsDto;
  locale: SupportedLocale;
  /** Review to open on arrival (`?id=`), e.g. from the Overview's Review button. */
  initialId?: string | null;
}) {
  const t = ADMIN_PROJECT_APPROVALS_TRANSLATIONS[locale];

  return (
    <AdminReviewProvider
      rejectCopy={t.rejectDialog}
      rejectReasons={ADMIN_PROJECT_REJECTION_REASONS.map((key) => ({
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
            icon="projectApprovals"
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
            <ProjectApprovalDetail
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
