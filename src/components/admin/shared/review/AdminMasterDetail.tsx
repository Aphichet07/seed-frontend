"use client";

import { createContext, Fragment, useContext, useMemo, useRef, useState } from "react";
import { ADMIN_FILTER_ALL, AdminFilterChips, type AdminFilterChipOption } from "../ui/AdminFilterChips";
import { AdminSelectableRow } from "../ui/AdminSelectableRow";
import { AdminIcon } from "../../shell/AdminIcons";
import { useEnterAnimation } from "../hooks/use-enter-animation";
import { useStaggerEnter } from "../hooks/use-stagger-enter";

export interface AdminMasterDetailItem {
  id: string;
  /** What the filter chips match against (category slug, user role…). */
  group: string;
  /** Row content, rendered on the server. */
  row: React.ReactNode;
  /** Review pane, rendered on the server (interactive bits are client islands inside). */
  detail: React.ReactNode;
}

interface AdminMasterDetailContextValue {
  select: (id: string | null) => void;
  /** Open a review even if the current filter hides its row (the filter resets to All). */
  open: (id: string) => void;
}

const AdminMasterDetailContext = createContext<AdminMasterDetailContextValue | null>(null);

function useAdminMasterDetail(): AdminMasterDetailContextValue {
  const value = useContext(AdminMasterDetailContext);
  if (!value) throw new Error("useAdminMasterDetail must be used inside <AdminMasterDetail>");
  return value;
}

/**
 * Master–detail frame shared by Project Approvals and Funding Requests:
 *
 *   ┌ Header ─────────────────────────────────────────── [EN] ┐
 *   ├ [All] [chip] [chip] …                                    ┤
 *   ├ List (300–360px) │ Review pane (scrolls)                 ┤  lg+
 *   └───────────────────────────────────────────────────────────┘
 *
 * Below lg the list shows first; choosing a row swaps it for the pane (with a
 * "Back" link, AdminBackButton). Changing the filter closes a review that the
 * new filter hides. Until a row is chosen the pane shows `placeholder`
 * (AdminQueueOverview: queue numbers, checklist, "Review oldest request").
 *
 * Only the filter, the selection and the animations run in the browser. The
 * header, every row and every pane are rendered on the server and arrive as
 * finished output, so the browser does not need the code, the translation
 * tables or the formatting helpers that build them.
 */
export function AdminMasterDetail({
  header,
  filterLabel,
  filterOptions,
  items,
  sectionLabel,
  listLabel,
  emptyText,
  emptyFilterText,
  placeholder,
  initialSelectedId = null,
}: {
  header: React.ReactNode;
  filterLabel: string;
  filterOptions: AdminFilterChipOption<string>[];
  items: AdminMasterDetailItem[];
  sectionLabel: string;
  listLabel: string;
  emptyText: string;
  emptyFilterText: string;
  /** Pane content before a row is chosen, rendered on the server. */
  placeholder: React.ReactNode;
  /** Open this review on arrival (ignored when no item has that id). */
  initialSelectedId?: string | null;
}) {
  const [filter, setFilter] = useState<string>(ADMIN_FILTER_ALL);
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    initialSelectedId && items.some((item) => item.id === initialSelectedId)
      ? initialSelectedId
      : null,
  );

  const visibleItems =
    filter === ADMIN_FILTER_ALL ? items : items.filter((item) => item.group === filter);
  const selected = items.find((item) => item.id === selectedId) ?? null;

  const changeFilter = (next: string) => {
    setFilter(next);
    if (selected && next !== ADMIN_FILTER_ALL && selected.group !== next) setSelectedId(null);
  };

  // On every filter change the rows settle in one after another.
  const listRef = useRef<HTMLDivElement>(null);
  useStaggerEnter(listRef, filter);

  // Pane slides in from the right each time a different row is chosen.
  const paneRef = useRef<HTMLDivElement>(null);
  useEnterAnimation(
    paneRef,
    selectedId,
    [
      { opacity: 0, transform: "translateX(24px)" },
      { opacity: 1, transform: "translateX(0)" },
    ],
    { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  );

  const context = useMemo<AdminMasterDetailContextValue>(
    () => ({
      select: setSelectedId,
      open: (id) => {
        const item = items.find((candidate) => candidate.id === id);
        if (!item) return;
        setFilter((current) =>
          current === ADMIN_FILTER_ALL || current === item.group ? current : ADMIN_FILTER_ALL,
        );
        setSelectedId(id);
      },
    }),
    [items],
  );

  return (
    <AdminMasterDetailContext.Provider value={context}>
      {/* 5rem = the shell's lg:py-10 (top + bottom), so the panel ends at the viewport edge. */}
      <div className="flex flex-col gap-6 lg:h-[calc(100dvh-5rem)] lg:min-h-[640px]">
        <div className="space-y-4">
          {header}
          <AdminFilterChips
            options={filterOptions}
            selected={filter}
            onSelect={changeFilter}
            label={filterLabel}
          />
        </div>

        <section
          aria-label={sectionLabel}
          className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] lg:grid-cols-[minmax(300px,360px)_1fr]"
        >
          <div
            className={`min-h-0 lg:block lg:overflow-y-auto lg:border-r lg:border-[var(--color-border-subtle)] ${
              selected ? "hidden" : ""
            }`}
          >
            <div ref={listRef}>
              {visibleItems.length === 0 ? (
                <p className="py-10 text-center text-[13px] text-[var(--color-text-muted)]">
                  {filter === ADMIN_FILTER_ALL ? emptyText : emptyFilterText}
                </p>
              ) : (
                <ol aria-label={listLabel}>
                  {visibleItems.map((item) => (
                    <li key={item.id}>
                      <AdminSelectableRow
                        selected={item.id === selectedId}
                        onSelect={() => setSelectedId(item.id)}
                      >
                        {item.row}
                      </AdminSelectableRow>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>

          <div ref={paneRef} className={`min-h-0 flex-col ${selected ? "flex" : "hidden lg:flex"}`}>
            {selected ? (
              // Keyed: each review starts fresh (media tab, scroll position, highlights).
              <Fragment key={selected.id}>{selected.detail}</Fragment>
            ) : (
              placeholder
            )}
          </div>
        </section>
      </div>
    </AdminMasterDetailContext.Provider>
  );
}

/** "Back to queue / list" link at the top of a pane; shown below lg only. */
export function AdminBackButton({ label }: { label: string }) {
  const { select } = useAdminMasterDetail();
  return (
    <button
      type="button"
      onClick={() => select(null)}
      className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-[var(--color-action)] lg:hidden"
    >
      <AdminIcon name="arrowLeft" className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

/**
 * "Review oldest request" button in the empty pane: opens that review (and
 * resets the filter if it hides the row). The button's look follows the
 * dashboard's Review button.
 */
export function AdminOpenReviewButton({ id, label }: { id: string; label: string }) {
  const { open } = useAdminMasterDetail();
  return (
    <button
      type="button"
      onClick={() => open(id)}
      className="group inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[var(--color-action)] pl-5 pr-4 text-[13px] font-medium text-[var(--color-primary)] shadow-[0_8px_18px_-8px_rgba(29,108,226,0.55)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-action-hover)] hover:shadow-[0_12px_24px_-10px_rgba(29,108,226,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)]/40 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0"
    >
      {label}
      <AdminIcon
        name="arrowRight"
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </button>
  );
}
