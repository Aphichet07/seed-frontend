import type { SupportedLocale } from "@/types/shared";

/**
 * `/admin/log` page copy. The wording of each entry (action names, reasons)
 * is shared with the dashboard's activity card: ADMIN_DASHBOARD_TRANSLATIONS.activity.
 */
export interface AdminLogsTranslations {
  title: string;
  filterLabel: string;
  all: string;
  /** `{count}` = number of entries shown. */
  count: string;
  /** `{name}` = the admin who made the decision. */
  by: string;
  search: { placeholder: string; button: string; empty: string };
  listLabel: string;
  empty: string;
  emptyFilter: string;
}

export const ADMIN_LOGS_TRANSLATIONS: Record<SupportedLocale, AdminLogsTranslations> = {
  EN: {
    title: "Moderation Log",
    filterLabel: "Filter log by action",
    all: "All Activity",
    count: "{count} entries",
    by: "by {name}",
    search: {
      placeholder: "Search by project, action, reason, admin or date",
      button: "Search",
      empty: "No entries match your search.",
    },
    listLabel: "Moderation log",
    empty: "No moderation activity yet.",
    emptyFilter: "No entries for this action.",
  },
  TH: {
    title: "บันทึกการตรวจสอบ",
    filterLabel: "กรองบันทึกตามการดำเนินการ",
    all: "ทั้งหมด",
    count: "{count} รายการ",
    by: "โดย {name}",
    search: {
      placeholder: "ค้นหาจากชื่อโปรเจกต์ การดำเนินการ เหตุผล ชื่อ admin หรือวันที่",
      button: "ค้นหา",
      empty: "ไม่พบรายการที่ตรงกับคำค้นหา",
    },
    listLabel: "บันทึกการตรวจสอบ",
    empty: "ยังไม่มีบันทึกการตรวจสอบ",
    emptyFilter: "ไม่มีรายการสำหรับการดำเนินการนี้",
  },
};
