/**
 * Selectable master-list row (Figma): full-width button with an edge-to-edge
 * divider, so the hover / selected tint fills the whole row from border to border.
 * Hover tints the row light blue and grows a blue bar on the left edge from
 * the middle; the selected row keeps the stronger tint and the full bar.
 * Used by the Project Approvals and Funding Requests queues (AdminMasterDetail).
 */
export function AdminSelectableRow({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative block w-full cursor-pointer border-b border-[var(--color-border-subtle)] px-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-action)] sm:px-5 ${
        selected
          ? "bg-[var(--color-action)]/10"
          : "bg-[var(--color-primary)] hover:bg-[var(--color-action)]/[0.05]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-[3px] origin-center bg-[var(--color-action)] transition-transform duration-200 ease-out motion-reduce:transition-none ${
          selected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
        }`}
      />
      <div className="py-3">{children}</div>
    </button>
  );
}
