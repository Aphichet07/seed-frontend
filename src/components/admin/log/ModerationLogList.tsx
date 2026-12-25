"use client";

import { Fragment, useRef, useState } from "react";
import {
  ADMIN_FILTER_ALL,
  AdminFilterChips,
  type AdminFilterChipOption,
} from "../shared/ui/AdminFilterChips";
import { ADMIN_ACTIVITY_TABLE_COLUMNS } from "../shared/ui/AdminActivityRow";
import { useStaggerEnter } from "../shared/hooks/use-stagger-enter";

export interface ModerationLogEntry {
  id: string;
  action: string;
  /** Everything the search box matches: action, reason, project, admin, date and time. */
  searchText: string;
  /** An AdminActivityRow (an <li>), rendered on the server. */
  row: React.ReactNode;
}

/**
 * The browser-side part of `/admin/log`: the action filter. Every row is
 * rendered on the server and passed in; this only hides what the chosen
 * filter does not match and replays the staggered row entrance on each change.
 */
export function ModerationLogList({
  entries,
  filterLabel,
  filterOptions,
  countLabels,
  listLabel,
  emptyText,
  emptyFilterText,
  search,
}: {
  entries: ModerationLogEntry[];
  filterLabel: string;
  filterOptions: AdminFilterChipOption<string>[];
  /** "{count} entries" per filter key, prepared on the server. */
  countLabels: Record<string, string>;
  listLabel: string;
  emptyText: string;
  emptyFilterText: string;
  search: { placeholder: string; button: string; empty: string };
}) {
  const [filter, setFilter] = useState<string>(ADMIN_FILTER_ALL);
  const [query, setQuery] = useState("");
  const needle = query.trim().toLocaleLowerCase();
  const byAction =
    filter === ADMIN_FILTER_ALL ? entries : entries.filter((entry) => entry.action === filter);
  // Live search on top of the action filter; every word must appear somewhere in the entry.
  const visible = needle
    ? byAction.filter((entry) => {
        const text = entry.searchText.toLocaleLowerCase();
        return needle.split(/\s+/).every((word) => text.includes(word));
      })
    : byAction;

  const listRef = useRef<HTMLDivElement>(null);
  useStaggerEnter(listRef, filter);
  const searchInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-4">
      {/* Search box: the Explore page's search bar copied (not imported) and
          wired up — results narrow as you type; the button just keeps focus in the box. */}
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          searchInputRef.current?.focus();
        }}
        className="flex items-center gap-[10px]"
      >
        <label className="relative flex-1">
          <span className="sr-only">{search.placeholder}</span>
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-[18px] top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={search.placeholder}
            className="h-[52px] w-full rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] pl-[52px] pr-4 text-[15px] text-[var(--color-secondary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-action)] focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="h-[52px] w-[120px] shrink-0 cursor-pointer rounded-[10px] bg-[var(--color-action)] text-[16px] font-normal text-[var(--color-primary)] transition-colors hover:bg-[var(--color-action-hover)] sm:w-[220px]"
        >
          {search.button}
        </button>
      </form>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <AdminFilterChips
          options={filterOptions}
          selected={filter}
          onSelect={setFilter}
          label={filterLabel}
        />
        <p
          className="shrink-0 text-[12px] tabular-nums text-[var(--color-text-muted)]"
          aria-live="polite"
        >
          {/* While searching, the same "{count} entries" label with the matching count */}
          {needle ? countLabels[filter].replace(/\d+/, String(visible.length)) : countLabels[filter]}
        </p>
      </div>

      <section
        aria-label={listLabel}
        className="rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-4 py-1 sm:px-5"
      >
        <div ref={listRef}>
          {visible.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-[var(--color-text-muted)]">
              {needle ? search.empty : filter === ADMIN_FILTER_ALL ? emptyText : emptyFilterText}
            </p>
          ) : (
            <ol className={`${ADMIN_ACTIVITY_TABLE_COLUMNS} divide-y divide-[var(--color-border-subtle)]`}>
              {/* Each row is already an <li> (AdminActivityRow) that spans these columns. */}
              {visible.map((entry) => (
                <Fragment key={entry.id}>{entry.row}</Fragment>
              ))}
            </ol>
          )}
        </div>
      </section>
    </div>
  );
}
