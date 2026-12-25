"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AdminRejectDialog, type AdminRejectDialogCopy } from "./AdminRejectDialog";

export type AdminDecisionStatus = "pending" | "published" | "rejected";

export interface AdminReviewDecision {
  status: AdminDecisionStatus;
  /** Funding Requests only: "Enable Micro-Funding" ticked. */
  microFunding: boolean;
}

const PENDING: AdminReviewDecision = { status: "pending", microFunding: false };

interface AdminReviewContextValue {
  decisionOf: (id: string) => AdminReviewDecision;
  update: (id: string, patch: Partial<AdminReviewDecision>) => void;
  /** Opens the "Reject & Comments" dialog for this request. */
  requestReject: (id: string, projectTitle: string) => void;
}

const AdminReviewContext = createContext<AdminReviewContextValue | null>(null);

export function useAdminReview(): AdminReviewContextValue {
  const value = useContext(AdminReviewContext);
  if (!value) throw new Error("useAdminReview must be used inside <AdminReviewProvider>");
  return value;
}

/**
 * Review decisions for a queue page (Project Approvals, Funding Requests),
 * kept in memory only (mock), plus the shared reject dialog. The dialog copy
 * and reasons arrive already translated from the server.
 */
export function AdminReviewProvider({
  rejectCopy,
  rejectReasons,
  children,
}: {
  rejectCopy: AdminRejectDialogCopy;
  rejectReasons: { key: string; label: string }[];
  children: React.ReactNode;
}) {
  const [decisions, setDecisions] = useState<Record<string, AdminReviewDecision>>({});
  const [rejecting, setRejecting] = useState<{ id: string; projectTitle: string } | null>(null);

  const update = useCallback((id: string, patch: Partial<AdminReviewDecision>) => {
    setDecisions((current) => ({ ...current, [id]: { ...(current[id] ?? PENDING), ...patch } }));
  }, []);

  const value = useMemo<AdminReviewContextValue>(
    () => ({
      decisionOf: (id) => decisions[id] ?? PENDING,
      update,
      requestReject: (id, projectTitle) => setRejecting({ id, projectTitle }),
    }),
    [decisions, update],
  );

  const closeDialog = useCallback(() => setRejecting(null), []);

  return (
    <AdminReviewContext.Provider value={value}>
      {children}
      {rejecting && (
        <AdminRejectDialog
          projectTitle={rejecting.projectTitle}
          reasons={rejectReasons}
          t={rejectCopy}
          onClose={closeDialog}
          onSend={() => {
            update(rejecting.id, { status: "rejected" });
            setRejecting(null);
          }}
        />
      )}
    </AdminReviewContext.Provider>
  );
}
