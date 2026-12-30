"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SupportedLocale } from "@/types/shared";

interface LocaleDatePickerProps {
  id?: string;
  value: string; // YYYY-MM-DD or ""
  onChange: (nextValue: string) => void;
  locale: SupportedLocale;
  hasError?: boolean;
  ariaLabel?: string;
  className?: string;
}

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const TH_MONTHS = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

const EN_WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const TH_WEEKDAYS = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

function parseIsoDate(iso: string): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  if (
    dt.getFullYear() !== y ||
    dt.getMonth() !== m - 1 ||
    dt.getDate() !== d
  ) {
    return null;
  }
  return dt;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

/**
 * Bilingual (EN/TH) right-aligned calendar date picker.
 * Replaces native `<input type="date">` so placeholder, calendar month/weekdays,
 * Buddhist Era (พ.ศ.) year formatting, and popover alignment follow the app locale.
 */
export function LocaleDatePicker({
  id,
  value,
  onChange,
  locale,
  hasError = false,
  ariaLabel,
  className = "",
}: LocaleDatePickerProps) {
  const isTh = locale === "TH";
  const parsed = useMemo(() => parseIsoDate(value), [value]);
  const today = useMemo(() => new Date(), []);

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(
    () => parsed?.getFullYear() ?? today.getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(
    () => parsed?.getMonth() ?? today.getMonth()
  );

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
  }, [parsed]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const formattedDisplay = useMemo(() => {
    if (!parsed) return "";
    return new Intl.DateTimeFormat(isTh ? "th-TH" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(parsed);
  }, [parsed, isTh]);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const cells: Array<{
      year: number;
      month: number;
      day: number;
      inCurrentMonth: boolean;
    }> = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const prevDate = new Date(viewYear, viewMonth - 1, daysInPrevMonth - i);
      cells.push({
        year: prevDate.getFullYear(),
        month: prevDate.getMonth(),
        day: prevDate.getDate(),
        inCurrentMonth: false,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        year: viewYear,
        month: viewMonth,
        day: d,
        inCurrentMonth: true,
      });
    }

    while (cells.length % 7 !== 0 || cells.length < 35) {
      const nextIdx = cells.length - (firstDayOfMonth + daysInMonth) + 1;
      const nextDate = new Date(viewYear, viewMonth + 1, nextIdx);
      cells.push({
        year: nextDate.getFullYear(),
        month: nextDate.getMonth(),
        day: nextDate.getDate(),
        inCurrentMonth: false,
      });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const todayIso = toIsoDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const monthLabel = isTh ? TH_MONTHS[viewMonth] : EN_MONTHS[viewMonth];
  const displayYear = isTh ? viewYear + 543 : viewYear;
  const weekdays = isTh ? TH_WEEKDAYS : EN_WEEKDAYS;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 h-[42px] sm:h-[45px] rounded-[10px] border bg-white px-3.5 text-left text-[13.5px] sm:text-[14.5px] transition-all cursor-pointer focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 ${
          hasError
            ? "border-[var(--color-status-error)]"
            : "border-[var(--color-border-subtle)] hover:border-black/35"
        }`}
      >
        <span
          className={
            formattedDisplay
              ? "text-[var(--color-secondary)] tabular-nums truncate"
              : "text-black/40 truncate"
          }
        >
          {formattedDisplay || (isTh ? "วว/ดด/ปปปป" : "dd/mm/yyyy")}
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-black/60"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
          <line x1="16" x2="16" y1="2" y2="6" />
          <line x1="8" x2="8" y1="2" y2="6" />
          <line x1="3" x2="21" y1="10" y2="10" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={isTh ? "เลือกวันที่" : "Choose date"}
          className="absolute right-0 mt-1.5 z-50 w-[286px] max-w-[calc(100vw-2rem)] rounded-[14px] border border-[var(--color-border-subtle)] bg-white p-3.5 shadow-[0_18px_42px_-12px_rgba(15,23,42,0.22)] animate-fade-in-slide"
        >
          {/* Month / Year Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <span className="text-[14px] font-semibold text-[var(--color-secondary)] tabular-nums">
              {monthLabel} {displayYear}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label={isTh ? "เดือนก่อนหน้า" : "Previous month"}
                className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[7px] text-black/70 hover:bg-black/[0.06] hover:text-black transition-colors cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                aria-label={isTh ? "เดือนถัดไป" : "Next month"}
                className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[7px] text-black/70 hover:bg-black/[0.06] hover:text-black transition-colors cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-0.5 text-center text-[11.5px] font-medium text-[var(--color-text-muted)] pb-1">
            {weekdays.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-0.5 text-center text-[13px] tabular-nums">
            {calendarCells.map((cell) => {
              const iso = toIsoDate(cell.year, cell.month, cell.day);
              const isSelected = value === iso;
              const isToday = todayIso === iso;
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`h-[34px] w-full rounded-[8px] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--color-action)] font-semibold text-white"
                      : isToday
                        ? "border border-[var(--color-action)]/45 bg-[var(--color-action)]/10 font-medium text-[var(--color-action)]"
                        : cell.inCurrentMonth
                          ? "text-[var(--color-secondary)] hover:bg-black/[0.06]"
                          : "text-black/30 hover:bg-black/[0.04]"
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          {/* Footer: Clear + Today */}
          <div className="mt-2.5 pt-2 border-t border-[var(--color-border-subtle)]/70 flex items-center justify-between text-[12.5px] font-medium">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
            >
              {isTh ? "ล้างค่า" : "Clear"}
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(todayIso);
                setViewYear(today.getFullYear());
                setViewMonth(today.getMonth());
                setOpen(false);
              }}
              className="text-[var(--color-action)] hover:underline cursor-pointer"
            >
              {isTh ? "วันนี้" : "Today"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
