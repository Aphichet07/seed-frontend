"use client";

import { useCallback, useState } from "react";
import { AdminDialog } from "../AdminDialog";
import { AdminIcon } from "../shell/AdminIcons";

/**
 * "View All" link of the activity log + the dialog it opens. The dialog body
 * (the full log grouped by day) is rendered on the server and passed in as
 * `children`; the browser only opens and closes it.
 */
export function ActivityLogViewAll({
  label,
  disabled,
  dialogTitle,
  dialogSubtitle,
  closeLabel,
  children,
}: {
  label: string;
  disabled: boolean;
  dialogTitle: string;
  dialogSubtitle: string;
  closeLabel: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={disabled}
        aria-haspopup="dialog"
        className="group inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-[var(--color-action)] hover:text-[var(--color-action-hover)] focus-visible:outline-none focus-visible:underline disabled:cursor-default disabled:opacity-40"
      >
        {label}
        <AdminIcon
          name="arrowRight"
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-disabled:translate-x-0 motion-reduce:transition-none"
        />
      </button>

      {open && (
        <AdminDialog
          title={dialogTitle}
          subtitle={dialogSubtitle}
          closeLabel={closeLabel}
          onClose={close}
          widthClassName="max-w-[640px]"
        >
          {children}
        </AdminDialog>
      )}
    </>
  );
}
