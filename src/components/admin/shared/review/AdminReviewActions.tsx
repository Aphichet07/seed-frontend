import { AdminIcon } from "../../shell/AdminIcons";

/**
 * Decision buttons shared by Project Approvals and Funding Requests.
 *
 * RejectButton — neutral outline that turns red on hover (copied from the
 * project delete button in ProjectDetailClient, not imported).
 *
 * PublishButton — same look & states as "Save Changes" on /profile → Settings
 * (EditProfileForm): action blue, soft blue shadow, darker on hover, press-down
 * and a white shimmer sweeping across on hover. Copied and adapted: the
 * original's .btn-shimmer lives in globals.css, so the sweep is rebuilt with an
 * ::after + transition. `locked` keeps the dimmed "disabled" look but stays
 * clickable (aria-disabled), so the page can point at what is missing.
 */
export function RejectButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-4 text-[13px] font-medium text-[var(--color-secondary)] transition-colors hover:border-[var(--color-status-error)]/30 hover:bg-[var(--color-status-error)]/10 hover:text-[var(--color-status-error)] sm:flex-none"
    >
      <AdminIcon name="close" className="h-4 w-4" />
      {label}
    </button>
  );
}

export function PublishButton({
  label,
  onClick,
  locked = false,
  describedBy,
}: {
  label: string;
  onClick: () => void;
  locked?: boolean;
  /** id of the element that explains why it is locked. */
  describedBy?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-disabled={locked || undefined}
      aria-describedby={locked ? describedBy : undefined}
      className="relative inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-[10px] bg-[var(--color-action)] px-5 text-[13px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] transition-all hover:bg-[var(--color-action-hover)] active:scale-[0.99] aria-disabled:opacity-50 aria-disabled:hover:bg-[var(--color-action)] aria-disabled:after:hidden sm:flex-none after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-[45%] after:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.28)_50%,transparent_100%)] after:content-[''] after:[transform:translateX(-120%)_skewX(-18deg)] hover:after:[transform:translateX(220%)_skewX(-18deg)] hover:after:transition-transform hover:after:duration-[850ms] hover:after:ease-[ease] motion-reduce:after:hidden"
    >
      <AdminIcon name="check" className="h-4 w-4" strokeWidth={2.25} />
      {label}
    </button>
  );
}

/** "Published · …" / "Rejected · …" line that replaces the buttons after a decision. */
export function DecisionStatus({
  status,
  label,
  note,
}: {
  status: "published" | "rejected";
  label: string;
  note: string;
}) {
  return (
    <p
      role="status"
      className={`flex items-center gap-2 text-[13px] font-medium ${
        status === "published" ? "text-[var(--color-action)]" : "text-[var(--color-status-error)]"
      }`}
    >
      <AdminIcon name={status === "published" ? "check" : "close"} className="h-4 w-4" />
      {label}
      <span className="font-normal text-[var(--color-text-muted)]">· {note}</span>
    </p>
  );
}
