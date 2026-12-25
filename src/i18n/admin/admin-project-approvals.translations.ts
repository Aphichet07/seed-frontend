import type { AdminQueueOverviewCopy } from "@/components/admin/shared/review/AdminQueueOverview";
import type { AdminEvidenceLinksCopy } from "@/components/admin/shared/review/EvidenceLinks";
import type { AdminRejectDialogCopy } from "@/components/admin/shared/review/AdminRejectDialog";
import type { AdminProjectRejectionReason } from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import {
  ADMIN_FUNDING_REQUESTS_TRANSLATIONS,
  type AdminFundingRequestsTranslations,
} from "./admin-funding-requests.translations";

/** `/admin/project-approvals` copy. Project content itself comes from the API. */
export interface AdminProjectApprovalsTranslations {
  title: string;
  filterLabel: string;
  allRequests: string;
  queueLabel: string;
  listLabel: string;
  empty: string;
  emptyFilter: string;
  /** Empty review pane (before a request is chosen). */
  overview: AdminQueueOverviewCopy;
  backToQueue: string;
  /** `{date}` · `{time}` */
  submitted: string;
  /** Media inspector copy — the same strings as Funding Requests. */
  media: AdminFundingRequestsTranslations["media"];
  /** `{count}` / `{limit}` */
  details: { heading: string; characters: string };
  tools: { heading: string };
  /** Evidence links (`project_links`), grouped like the creator's submit form. */
  links: AdminEvidenceLinksCopy;
  creator: {
    heading: string;
    /** `{year}` */
    year: string;
    /** `{count}` */
    teammates: string;
    noTeammates: string;
  };
  actions: {
    reject: string;
    publish: string;
    published: string;
    publishedNote: string;
    rejected: string;
    rejectedNote: string;
  };
  rejectDialog: AdminRejectDialogCopy & { reasons: Record<AdminProjectRejectionReason, string> };
}

export const ADMIN_PROJECT_APPROVALS_TRANSLATIONS: Record<
  SupportedLocale,
  AdminProjectApprovalsTranslations
> = {
  EN: {
    title: "Project Approvals (Credibility & Evidence)",
    filterLabel: "Filter requests by category",
    allRequests: "All Requests",
    queueLabel: "Approval queue",
    listLabel: "Project requests",
    empty: "No projects are waiting for approval.",
    emptyFilter: "No project requests in this category.",
    overview: {
      title: "Select a request to start reviewing",
      description: "Pick one from the list, or start with the request that has waited longest.",
      waiting: "Waiting",
      oldest: "Oldest request",
      byCategory: "By category",
      checklistHeading: "What to check",
      checklist: [
        "The creator signs in with a university (.ac.th) email",
        "Evidence links open and match the project",
        "Banner, video and gallery follow the media rules",
      ],
      start: "Review oldest request",
    },
    backToQueue: "Back to queue",
    submitted: "Submitted {date} · {time}",
    media: ADMIN_FUNDING_REQUESTS_TRANSLATIONS.EN.media,
    details: { heading: "Project Description", characters: "{count} / {limit} chars" },
    tools: { heading: "Tools" },
    links: {
      heading: "Evidence Links",
      video: "Presentation Video URL",
      videoHint: "YouTube / Vimeo",
      evidence: "Evidence Link",
      evidenceHint: "GitHub Repo / Deployed URL",
      design: "Design / Prototype Link",
      designHint: "Figma",
      missing: "Not provided",
      open: "Open {label} in a new tab",
    },
    creator: {
      heading: "Team",
      year: "Year {year}",
      teammates: "Teammates ({count}):",
      noTeammates: "Solo project",
    },
    actions: {
      reject: "Reject & Comments",
      publish: "Approve",
      published: "Published",
      publishedNote: "Passed the credibility check and is now public.",
      rejected: "Rejected",
      rejectedNote: "Sent back to the creator with your comments.",
    },
    rejectDialog: {
      title: "Reject project & send comments",
      subtitle: "Tell the creator of “{project}” what failed the credibility check.",
      reasonsHeading: "Reasons (choose all that apply)",
      reasons: {
        unverified_university_email: "University e-mail could not be verified",
        broken_evidence_link: "Evidence link is broken or private",
        insufficient_evidence: "Not enough evidence that the work is real",
        misleading_description: "Description is misleading or incomplete",
        media_policy_violation: "Media breaks content guidelines",
        duplicate_submission: "Duplicate submission",
      },
      suggestionsLabel: "Suggestions",
      suggestionsPlaceholder: "What should the creator fix before resubmitting?",
      close: "Close",
      send: "Send",
      pickReason: "Choose at least one reason.",
    },
  },
  TH: {
    title: "อนุมัติโปรเจกต์ (ความน่าเชื่อถือและหลักฐาน)",
    filterLabel: "กรองคำขอตามหมวดหมู่",
    allRequests: "คำขอทั้งหมด",
    queueLabel: "คิวรออนุมัติ",
    listLabel: "รายการคำขอ",
    empty: "ไม่มีโปรเจกต์ที่รออนุมัติ",
    emptyFilter: "ไม่มีคำขอในหมวดหมู่นี้",
    overview: {
      title: "เลือกคำขอเพื่อเริ่มตรวจสอบ",
      description: "เลือกจากรายการด้านซ้าย หรือเริ่มจากคำขอที่รอนานที่สุด",
      waiting: "รอตรวจ",
      oldest: "รอนานที่สุด",
      byCategory: "แยกตามหมวดหมู่",
      checklistHeading: "สิ่งที่ต้องตรวจ",
      checklist: [
        "ผู้สร้างใช้อีเมลมหาวิทยาลัย (.ac.th)",
        "ลิงก์หลักฐานเปิดได้และตรงกับโปรเจกต์",
        "แบนเนอร์ วิดีโอ และแกลเลอรีเป็นไปตามข้อกำหนดสื่อ",
      ],
      start: "ตรวจคำขอที่รอนานที่สุด",
    },
    backToQueue: "กลับไปที่คิว",
    submitted: "ส่งเมื่อ {date} · {time}",
    media: ADMIN_FUNDING_REQUESTS_TRANSLATIONS.TH.media,
    details: { heading: "รายละเอียดโปรเจกต์", characters: "{count} / {limit} ตัวอักษร" },
    tools: { heading: "เครื่องมือ" },
    links: {
      heading: "ลิงก์หลักฐาน",
      video: "ลิงก์วิดีโอนำเสนอ",
      videoHint: "YouTube / Vimeo",
      evidence: "ลิงก์หลักฐาน",
      evidenceHint: "GitHub Repo / เว็บที่ deploy แล้ว",
      design: "ลิงก์งานออกแบบ / ต้นแบบ",
      designHint: "Figma",
      missing: "ไม่ได้ระบุ",
      open: "เปิด {label} ในแท็บใหม่",
    },
    creator: {
      heading: "ทีม",
      year: "ปี {year}",
      teammates: "สมาชิกทีม ({count}):",
      noTeammates: "ทำคนเดียว",
    },
    actions: {
      reject: "ปฏิเสธและแสดงความคิดเห็น",
      publish: "อนุมัติ",
      published: "เผยแพร่แล้ว",
      publishedNote: "ผ่านการตรวจความน่าเชื่อถือและแสดงต่อสาธารณะแล้ว",
      rejected: "ปฏิเสธแล้ว",
      rejectedNote: "ส่งกลับให้ผู้สร้างพร้อมความคิดเห็นแล้ว",
    },
    rejectDialog: {
      title: "ปฏิเสธโปรเจกต์และส่งความคิดเห็น",
      subtitle: "บอกผู้สร้าง “{project}” ว่าไม่ผ่านการตรวจความน่าเชื่อถือเพราะอะไร",
      reasonsHeading: "เหตุผล (เลือกได้หลายข้อ)",
      reasons: {
        unverified_university_email: "ยืนยันอีเมลมหาวิทยาลัยไม่ได้",
        broken_evidence_link: "ลิงก์หลักฐานใช้งานไม่ได้หรือเป็นแบบส่วนตัว",
        insufficient_evidence: "หลักฐานไม่พอว่าผลงานมีอยู่จริง",
        misleading_description: "คำอธิบายทำให้เข้าใจผิดหรือไม่ครบ",
        media_policy_violation: "สื่อไม่เป็นไปตามข้อกำหนดเนื้อหา",
        duplicate_submission: "ส่งโปรเจกต์ซ้ำ",
      },
      suggestionsLabel: "ข้อเสนอแนะ",
      suggestionsPlaceholder: "ผู้สร้างควรแก้อะไรก่อนส่งใหม่?",
      close: "ปิด",
      send: "ส่ง",
      pickReason: "เลือกเหตุผลอย่างน้อย 1 ข้อ",
    },
  },
};
