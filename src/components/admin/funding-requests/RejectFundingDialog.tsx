"use client";

import type { AdminFundingRequestsTranslations } from "@/i18n/admin/admin-funding-requests.translations";
import {
  ADMIN_FUNDING_REJECTION_REASONS,
  type AdminFundingRejectionReason,
} from "@/types/admin/funding-requests";
import { AdminRejectDialog, type AdminRejection } from "../AdminRejectDialog";

export type AdminFundingRejection = AdminRejection<AdminFundingRejectionReason>;

/** Funding-plan reasons on top of the shared AdminRejectDialog. */
export function RejectFundingDialog({
  projectTitle,
  t,
  onClose,
  onSend,
}: {
  projectTitle: string;
  t: AdminFundingRequestsTranslations["rejectDialog"];
  onClose: () => void;
  onSend: (rejection: AdminFundingRejection) => void;
}) {
  return (
    <AdminRejectDialog
      projectTitle={projectTitle}
      reasons={ADMIN_FUNDING_REJECTION_REASONS.map((key) => ({ key, label: t.reasons[key] }))}
      t={t}
      onClose={onClose}
      onSend={onSend}
    />
  );
}
