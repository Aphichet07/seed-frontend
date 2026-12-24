export type AdminStatusTone = "success" | "pending" | "error" | "neutral";

const TONE_CLASS: Record<AdminStatusTone, string> = {
  success: "bg-[var(--color-status-success)]/10 text-[var(--color-status-success)]",
  pending: "bg-[var(--color-status-pending)]/15 text-[var(--color-secondary)]",
  error: "bg-[var(--color-status-error)]/10 text-[var(--color-status-error)]",
  neutral: "bg-[var(--color-border-subtle)]/60 text-[var(--color-text-muted)]",
};

const DOT_CLASS: Record<AdminStatusTone, string> = {
  success: "bg-[var(--color-status-success)]",
  pending: "bg-[var(--color-status-pending)]",
  error: "bg-[var(--color-status-error)]",
  neutral: "bg-[var(--color-text-muted)]",
};

/** Small tinted status pill (status colours from design-tokens), optional leading dot. */
export function AdminStatusBadge({
  tone,
  children,
  dot = false,
}: {
  tone: AdminStatusTone;
  children: React.ReactNode;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[10px] font-medium ${TONE_CLASS[tone]}`}
    >
      {dot && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${DOT_CLASS[tone]}`} />}
      {children}
    </span>
  );
}
