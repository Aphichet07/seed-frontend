import { AdminIcon } from "../../shell/AdminIcons";

/**
 * Square checkbox used across the admin console: a real (visually hidden)
 * `<input type="checkbox">` plus a drawn box — action blue with a white tick
 * when checked. Put it inside a `<label>` so the whole row toggles it.
 */
export function AdminCheckbox({
  checked,
  onChange,
  className = "",
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer absolute inset-0 m-0 cursor-pointer opacity-0"
      />
      <span
        aria-hidden="true"
        className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-action)]/40 ${
          checked
            ? "border-[var(--color-action)] bg-[var(--color-action)] text-[var(--color-primary)]"
            : "border-[var(--color-border-subtle)] bg-[var(--color-primary)] text-transparent"
        }`}
      >
        <AdminIcon name="check" className="h-3 w-3" strokeWidth={3} />
      </span>
    </span>
  );
}
