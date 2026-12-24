"use client";

import { DecisionStatus, PublishButton, RejectButton } from "./AdminReviewActions";
import { useAdminReview } from "./AdminReviewProvider";

export interface AdminDecisionFooterCopy {
  reject: string;
  publish: string;
  published: string;
  rejected: string;
  publishedNote: string;
  rejectedNote: string;
}

/**
 * Reject / Publish at the very end of a review pane, or the decision line
 * once decided. Publish works straight away (Project Approvals); Funding
 * Requests uses FundingDecisionPanel, which adds the micro-funding step.
 */
export function AdminDecisionFooter({
  id,
  projectTitle,
  t,
}: {
  id: string;
  projectTitle: string;
  t: AdminDecisionFooterCopy;
}) {
  const { decisionOf, update, requestReject } = useAdminReview();
  const { status } = decisionOf(id);

  return (
    <footer className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5">
      {status === "pending" ? (
        <>
          <RejectButton label={t.reject} onClick={() => requestReject(id, projectTitle)} />
          <PublishButton label={t.publish} onClick={() => update(id, { status: "published" })} />
        </>
      ) : (
        <DecisionStatus
          status={status}
          label={status === "published" ? t.published : t.rejected}
          note={status === "published" ? t.publishedNote : t.rejectedNote}
        />
      )}
    </footer>
  );
}
