import type {
  AdminModerationAction,
  AdminRejectionReason,
  AdminReviewStage,
} from "@/types/admin/dashboard";
import type { SupportedLocale } from "@/types/shared";

/** `/admin` Dashboard Overview copy. Data (titles, names) comes from the API. */
export interface AdminDashboardTranslations {
  header: { title: string };
  stats: {
    pendingCredibility: { label: string; caption: string; link: string };
    pendingFunding: { label: string; caption: string; link: string };
    activeCampaigns: { label: string; caption: string };
    totalFunding: { label: string; caption: string };
  };
  radar: {
    title: string;
    /** `{count}` = number of categories. */
    subtitle: string;
    empty: string;
    /** `{count}` = number of projects. */
    projects: string;
    /** Names of the three radar series (legend + tooltip). */
    series: { submitted: string; credibility: string; funding: string };
    /** Accessible name of the per-category summary list. */
    legendLabel: string;
    /** Accessible name of the series switch above the radar. */
    switchLabel: string;
  };
  activity: {
    title: string;
    subtitle: string;
    /** Link to the full log page (`/admin/log`). */
    viewAll: string;
    empty: string;
    scrollAreaLabel: string;
    actions: Record<AdminModerationAction, string>;
    approvedProjectDetail: string;
    /** `{amount}` = formatted funding target. */
    approvedFundingDetail: string;
    reasons: Record<AdminRejectionReason, string>;
  };
  queue: {
    title: string;
    subtitle: string;
    empty: string;
    columns: { project: string; category: string; stage: string; submitted: string; action: string };
    stages: Record<AdminReviewStage, string>;
    inspect: string;
  };
}

export const ADMIN_DASHBOARD_TRANSLATIONS: Record<SupportedLocale, AdminDashboardTranslations> = {
  EN: {
    header: {
      title: "Overview",
    },
    stats: {
      pendingCredibility: {
        label: "Pending Credibility Reviews",
        caption: "Awaiting evidence",
        link: "Inspect",
      },
      pendingFunding: {
        label: "Pending Funding Requests",
        caption: "Approved, seeking funding",
        link: "Verify Plans",
      },
      activeCampaigns: { label: "Active Live Campaigns", caption: "Verified projects accepting funding" },
      totalFunding: { label: "Total Funding", caption: "Educational micro-funding records" },
    },
    radar: {
      title: "Category Matrix Analytics",
      subtitle: "All submitted projects across {count} categories",
      empty: "No category data yet.",
      projects: "{count} projects",
      series: {
        submitted: "Submitted projects",
        credibility: "Pending credibility",
        funding: "Pending funding",
      },
      legendLabel: "Counts per category",
      switchLabel: "Choose what the radar shows",
    },
    activity: {
      title: "Recent Moderation Activity Log",
      subtitle: "Live audit trail of approvals, funding activations, and rejections",
      viewAll: "View All",
      empty: "No moderation activity yet.",
      scrollAreaLabel: "Moderation activity",
      actions: {
        approved_project: "Approved Project",
        rejected_project: "Rejected Project",
        approved_funding: "Approved Funding",
        rejected_funding: "Rejected Funding",
      },
      approvedProjectDetail: "Verified credibility & .ac.th email",
      approvedFundingDetail: "Opened micro-funding (Goal {amount})",
      reasons: {
        broken_evidence_link: "Broken evidence link",
        unverified_university_email: "University email could not be verified",
        media_policy_violation: "Media breaks content guidelines",
        unrealistic_budget: "Budget plan is not realistic",
        duplicate_submission: "Duplicate submission",
      },
    },
    queue: {
      title: "Priority Action Queue",
      subtitle: "Most recent Credibility and Funding Plan submissions",
      empty: "The queue is empty.",
      columns: {
        project: "Project & Creator",
        category: "Category",
        stage: "Review Stage",
        submitted: "Submitted",
        action: "Action",
      },
      stages: { credibility: "Credibility", funding: "Funding" },
      inspect: "Review",
    },
  },
  TH: {
    header: {
      title: "ภาพรวม",
    },
    stats: {
      pendingCredibility: {
        label: "รอตรวจความน่าเชื่อถือ",
        caption: "รอตรวจหลักฐาน",
        link: "ตรวจสอบ",
      },
      pendingFunding: {
        label: "คำขอระดมทุนที่รออนุมัติ",
        caption: "ผ่านแล้ว รอเปิดระดมทุน",
        link: "ตรวจแผน",
      },
      activeCampaigns: { label: "แคมเปญที่เปิดอยู่", caption: "โปรเจกต์ที่ยืนยันแล้วและกำลังรับทุน" },
      totalFunding: { label: "ยอดระดมทุนรวม", caption: "บันทึกการระดมทุนเพื่อการศึกษา" },
    },
    radar: {
      title: "วิเคราะห์โปรเจกต์ตามหมวดหมู่",
      subtitle: "โปรเจกต์ที่ส่งเข้ามาทั้งหมดใน {count} หมวดหมู่",
      empty: "ยังไม่มีข้อมูลหมวดหมู่",
      projects: "{count} โปรเจกต์",
      series: {
        submitted: "โปรเจกต์ที่ส่งเข้ามา",
        credibility: "รอตรวจความน่าเชื่อถือ",
        funding: "รอตรวจแผนระดมทุน",
      },
      legendLabel: "จำนวนในแต่ละหมวดหมู่",
      switchLabel: "เลือกข้อมูลที่จะแสดงในกราฟ",
    },
    activity: {
      title: "บันทึกการตรวจสอบล่าสุด",
      subtitle: "ประวัติการอนุมัติ การเปิดระดมทุน และการปฏิเสธ",
      viewAll: "ดูทั้งหมด",
      empty: "ยังไม่มีบันทึกการตรวจสอบ",
      scrollAreaLabel: "บันทึกการตรวจสอบ",
      actions: {
        approved_project: "อนุมัติโปรเจกต์",
        rejected_project: "ปฏิเสธโปรเจกต์",
        approved_funding: "อนุมัติการระดมทุน",
        rejected_funding: "ปฏิเสธการระดมทุน",
      },
      approvedProjectDetail: "ยืนยันความน่าเชื่อถือและอีเมล .ac.th แล้ว",
      approvedFundingDetail: "เปิดระดมทุน (เป้าหมาย {amount})",
      reasons: {
        broken_evidence_link: "ลิงก์หลักฐานใช้งานไม่ได้",
        unverified_university_email: "ยืนยันอีเมลมหาวิทยาลัยไม่ได้",
        media_policy_violation: "สื่อไม่เป็นไปตามข้อกำหนดเนื้อหา",
        unrealistic_budget: "แผนงบประมาณไม่สมเหตุสมผล",
        duplicate_submission: "ส่งโปรเจกต์ซ้ำ",
      },
    },
    queue: {
      title: "คิวงานเร่งด่วน",
      subtitle: "คำขอตรวจความน่าเชื่อถือและแผนระดมทุนล่าสุด",
      empty: "ไม่มีงานในคิว",
      columns: {
        project: "โปรเจกต์และผู้สร้าง",
        category: "หมวดหมู่",
        stage: "ขั้นตอนตรวจสอบ",
        submitted: "ส่งเมื่อ",
        action: "ดำเนินการ",
      },
      stages: { credibility: "ความน่าเชื่อถือ", funding: "ระดมทุน" },
      inspect: "รีวิว",
    },
  },
};
