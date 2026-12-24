import { ADMIN_PROJECT_APPROVALS_TRANSLATIONS } from "@/i18n/admin/admin-project-approvals.translations";
import {
  ADMIN_PROJECT_REJECTION_REASONS,
  type AdminProjectApprovalsDto,
} from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { AdminMasterDetail } from "../AdminMasterDetail";
import { AdminPageHeader } from "../AdminPageHeader";
import { AdminReviewProvider } from "../AdminReviewProvider";
import { ApprovalRequestRow } from "./ApprovalRequestList";
import { categoryFilterOptions } from "./CategoryFilterChips";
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
}: {
  queue: AdminProjectApprovalsDto;
  locale: SupportedLocale;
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
