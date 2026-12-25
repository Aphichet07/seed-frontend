/** The "show everything" filter key used by the admin lists. */
export const ADMIN_FILTER_ALL = "all";

export interface AdminFilterChipOption<K extends string> {
  key: K;
  label: string;
  /** Design-token colour: shown as a dot, and as the fill once selected. */
  color?: string;
}

/**
 * Single-select filter pills — the landing page's category switcher
 * (TalentShowcaseSection) rebuilt for the admin console, not imported:
 * - idle: white pill, subtle border, muted text, colour dot in front;
 *   hover darkens the border and text,
 * - selected: filled with the option colour (black when it has none), white
 *   medium text, soft shadow, dot hidden.
 * Colours ease over 300ms so switching filters feels smooth.
 * Wraps onto extra lines on narrow screens instead of scrolling sideways.
 */
export function AdminFilterChips<K extends string>({
  options,
  selected,
  onSelect,
  label,
}: {
  options: AdminFilterChipOption<K>[];
  selected: K;
  onSelect: (key: K) => void;
  /** Accessible name of the group. */
  label: string;
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = option.key === selected;
        const fill = option.color ?? "var(--color-secondary)";
        return (
          <li key={option.key}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.key)}
              style={isSelected ? { backgroundColor: fill, borderColor: fill } : undefined}
              className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 text-[13px] transition-[background-color,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40 motion-reduce:transition-none ${
                isSelected
                  ? "font-medium text-[var(--color-primary)] shadow-sm"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-primary)] font-normal text-[var(--color-text-muted)] hover:border-[var(--color-secondary)]/35 hover:text-[var(--color-secondary)]"
              }`}
            >
              {/* Dot collapses (width + gap + opacity) instead of vanishing, so the
                  neighbouring chips glide rather than jump when the selection moves. */}
              {option.color && (
                <span
                  aria-hidden="true"
                  className={`h-2 shrink-0 rounded-full transition-[width,margin,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isSelected ? "-mr-2 w-0 opacity-0" : "w-2 opacity-100"
                  }`}
                  style={{ backgroundColor: option.color }}
                />
              )}
              {option.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
