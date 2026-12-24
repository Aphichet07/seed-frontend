import type { SupportedLocale } from "@/types/shared";

/**
 * Formatting helpers for the Admin dashboard.
 * Times are computed against the snapshot's `generatedAt` (not `Date.now()`)
 * and pinned to Asia/Bangkok so server and browser output always match.
 */
const TIME_ZONE = "Asia/Bangkok";

const CURRENCY_SYMBOL: Record<string, string> = { THB: "฿" };

/** "THB" → "฿"; unknown codes fall back to "USD ". */
export function currencyPrefix(currency: string): string {
  return CURRENCY_SYMBOL[currency] ?? `${currency} `;
}

/** "Goal {amount}" + { amount: "฿10,000" } → "Goal ฿10,000". */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

/** 1_240_000 satang → "฿12,400" (decimals only when non-zero). */
export function formatMinorAmount(amountMinor: number, currency: string): string {
  const major = amountMinor / 100;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(major) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(major);
  return `${currencyPrefix(currency)}${formatted}`;
}

/** EN "18 mins ago" / "4 hours ago"; TH "18 นาทีที่แล้ว" / "4 ชั่วโมงที่แล้ว". */
export function formatRelativeTime(
  iso: string,
  nowIso: string,
  locale: SupportedLocale = "EN"
): string {
  const diffMinutes = Math.max(
    0,
    Math.round((Date.parse(nowIso) - Date.parse(iso)) / 60_000)
  );
  const hours = Math.floor(diffMinutes / 60);
  const days = Math.floor(hours / 24);

  if (locale === "TH") {
    if (diffMinutes < 1) return "เมื่อสักครู่";
    if (diffMinutes < 60) return `${diffMinutes} นาทีที่แล้ว`;
    if (hours < 24) return `${hours} ชั่วโมงที่แล้ว`;
    return `${days} วันที่แล้ว`;
  }

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes} min${diffMinutes === 1 ? "" : "s"} ago`;
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

const dayKey = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date(iso));

/** Same day → "14:05", previous day → "Yesterday" / "เมื่อวาน", older → "20 Dec" / "20 ธ.ค.". */
export function formatActivityTime(
  iso: string,
  nowIso: string,
  locale: SupportedLocale = "EN"
): string {
  const today = dayKey(nowIso);
  const yesterday = dayKey(new Date(Date.parse(nowIso) - 86_400_000).toISOString());
  const day = dayKey(iso);

  if (day === today) {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  }
  if (day === yesterday) return locale === "TH" ? "เมื่อวาน" : "Yesterday";
  return new Intl.DateTimeFormat(locale === "TH" ? "th-TH" : "en-GB", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

/** "14:05" in Bangkok time. */
export function formatClockTime(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

/** Bangkok calendar day of a timestamp, e.g. "2026-12-22" — for grouping. */
export function bangkokDayKey(iso: string): string {
  return dayKey(iso);
}

/** Day heading: "Today" / "Yesterday" / "20 Dec 2026" (TH: "วันนี้" / "เมื่อวาน" / "20 ธ.ค. 2569"). */
export function formatDayLabel(iso: string, nowIso: string, locale: SupportedLocale = "EN"): string {
  const day = dayKey(iso);
  if (day === dayKey(nowIso)) return locale === "TH" ? "วันนี้" : "Today";
  if (day === dayKey(new Date(Date.parse(nowIso) - 86_400_000).toISOString())) {
    return locale === "TH" ? "เมื่อวาน" : "Yesterday";
  }
  return new Intl.DateTimeFormat(locale === "TH" ? "th-TH" : "en-GB", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

/** Compact "12m ago" / "3h ago" / "5d ago" (TH: "12 นาทีที่แล้ว" …) for dense lists. */
export function formatShortRelativeTime(
  iso: string,
  nowIso: string,
  locale: SupportedLocale = "EN"
): string {
  const minutes = Math.max(0, Math.round((Date.parse(nowIso) - Date.parse(iso)) / 60_000));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (locale === "TH") {
    if (minutes < 1) return "เมื่อสักครู่";
    if (minutes < 60) return `${minutes} นาทีที่แล้ว`;
    if (hours < 24) return `${hours} ชม.ที่แล้ว`;
    return `${days} วันที่แล้ว`;
  }
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

/** "Sep 28, 2026" / TH "28 ก.ย. 2569" (Bangkok calendar day). */
export function formatCalendarDate(iso: string, locale: SupportedLocale = "EN"): string {
  return new Intl.DateTimeFormat(locale === "TH" ? "th-TH" : "en-US", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}
