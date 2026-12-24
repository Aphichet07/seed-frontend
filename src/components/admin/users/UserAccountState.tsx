"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AdminDialog } from "../AdminDialog";
import { AdminIcon } from "../shell/AdminIcons";

/**
 * Browser-side account state for `/admin/users` (mock, in memory only):
 * which accounts were suspended / reactivated on this page, plus the
 * "Suspend account?" confirmation. Everything else on the page — rows,
 * profile panes, both versions of each status label — is rendered on the
 * server; these islands only pick which version to show.
 */

interface UserAccountContextValue {
  isSuspended: (id: string, initiallySuspended: boolean) => boolean;
  setSuspended: (id: string, suspended: boolean) => void;
  requestSuspend: (id: string, confirmTitle: string) => void;
}

const UserAccountContext = createContext<UserAccountContextValue | null>(null);

function useUserAccounts(): UserAccountContextValue {
  const value = useContext(UserAccountContext);
  if (!value) throw new Error("useUserAccounts must be used inside <UserAccountProvider>");
  return value;
}

export interface SuspendDialogCopy {
  body: string;
  close: string;
  cancel: string;
  confirm: string;
}

export function UserAccountProvider({
  t,
  children,
}: {
  t: SuspendDialogCopy;
  children: React.ReactNode;
}) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [confirming, setConfirming] = useState<{ id: string; title: string } | null>(null);

  const setSuspended = useCallback(
    (id: string, suspended: boolean) =>
      setOverrides((current) => ({ ...current, [id]: suspended })),
    [],
  );

  const value = useMemo<UserAccountContextValue>(
    () => ({
      isSuspended: (id, initiallySuspended) => overrides[id] ?? initiallySuspended,
      setSuspended,
      requestSuspend: (id, title) => setConfirming({ id, title }),
    }),
    [overrides, setSuspended],
  );

  const closeDialog = useCallback(() => setConfirming(null), []);

  return (
    <UserAccountContext.Provider value={value}>
      {children}
      {confirming && (
        <AdminDialog
          title={confirming.title}
          closeLabel={t.close}
          onClose={closeDialog}
          widthClassName="max-w-[440px]"
          footer={
            <>
              <button
                type="button"
                onClick={closeDialog}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)] px-5 text-[13px] font-medium transition-colors hover:border-[var(--color-secondary)]/35"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSuspended(confirming.id, true);
                  setConfirming(null);
                }}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[var(--color-status-error)] px-5 text-[13px] font-medium text-[var(--color-primary)] transition-opacity hover:opacity-90"
              >
                {t.confirm}
              </button>
            </>
          }
        >
          <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-text-muted)]">
            {t.body}
          </p>
        </AdminDialog>
      )}
    </UserAccountContext.Provider>
  );
}

/** Shows the server-rendered `active` or `suspended` version for this account. */
export function UserStatusSwitch({
  id,
  initiallySuspended,
  active,
  suspended,
}: {
  id: string;
  initiallySuspended: boolean;
  active: React.ReactNode;
  suspended: React.ReactNode;
}) {
  const { isSuspended } = useUserAccounts();
  return <>{isSuspended(id, initiallySuspended) ? suspended : active}</>;
}

export interface UserAccountActionsCopy {
  suspendedNote: string;
  reactivate: string;
  suspend: string;
}

/** Account action at the very end of the profile pane: Suspend (confirmed) or Reactivate. */
export function UserAccountActions({
  id,
  initiallySuspended,
  confirmTitle,
  t,
}: {
  id: string;
  initiallySuspended: boolean;
  /** "Suspend {name}?" — already filled on the server. */
  confirmTitle: string;
  t: UserAccountActionsCopy;
}) {
  const { isSuspended, setSuspended, requestSuspend } = useUserAccounts();

  return (
    <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border-subtle)] pt-5">
      {isSuspended(id, initiallySuspended) ? (
        <>
          <p className="mr-auto text-[12px] text-[var(--color-status-error)]">{t.suspendedNote}</p>
          <button
            type="button"
            onClick={() => setSuspended(id, false)}
            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[var(--color-action)]/40 px-4 text-[12px] font-medium text-[var(--color-action)] transition-colors hover:bg-[var(--color-action)]/10"
          >
            <AdminIcon name="check" className="h-3.5 w-3.5" strokeWidth={2.25} />
            {t.reactivate}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => requestSuspend(id, confirmTitle)}
          className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[var(--color-status-error)]/40 px-4 text-[12px] font-medium text-[var(--color-status-error)] transition-colors hover:border-[var(--color-status-error)] hover:bg-[var(--color-status-error)]/10"
        >
          <AdminIcon name="close" className="h-3.5 w-3.5" />
          {t.suspend}
        </button>
      )}
    </footer>
  );
}
