import type { AdminFundingRejectionReason } from "@/types/admin/funding-requests";
import type { SupportedLocale } from "@/types/shared";

/** `/admin/funding-requests` copy. Project content itself comes from the API. */
export interface AdminFundingRequestsTranslations {
  title: string;
  description: string;
  filterLabel: string;
  allRequests: string;
  queueLabel: string;
  listLabel: string;
  empty: string;
  emptyFilter: string;
  selectPrompt: string;
  backToQueue: string;
  /** `{date}` = submitted time. */
  submitted: string;
  media: {
    heading: string;
    tabsLabel: string;
    banner: string;
    /** `{count}` */
    video: string;
    /** `{count}` / `{limit}` */
    gallery: string;
    noMedia: string;
    videoNote: string;
    /** `{width}` × `{height}` */
    size: string;
    /** `{name}` = image alt text. */
    expand: string;
    closeViewer: string;
  };
  details: { heading: string; /** `{count}` */ characters: string };
  tools: { heading: string };
  team: { heading: string; owner: string };
  microFunding: { title: string; /** `{amount}` */ caption: string };
  plan: {
    heading: string;
    goal: string;
    /** `{amount}` */
    goalCaption: string;
    duration: string;
    /** `{count}` */
    days: string;
    durationCaption: string;
  };
  milestones: {
    heading: string;
    /** `{index}` */
    label: string;
    /** `{total}` / `{goal}` */
    total: string;
    mismatch: string;
  };
  actions: {
    reject: string;
    publish: string;
    published: string;
    publishedWithFunding: string;
    rejected: string;
    rejectedNote: string;
  };
  rejectDialog: {
    title: string;
    /** `{project}` */
    subtitle: string;
    reasonsHeading: string;
    reasons: Record<AdminFundingRejectionReason, string>;
    suggestionsLabel: string;
    suggestionsPlaceholder: string;
    close: string;
    send: string;
    pickReason: string;
  };
}

export const ADMIN_FUNDING_REQUESTS_TRANSLATIONS: Record<
  SupportedLocale,
  AdminFundingRequestsTranslations
> = {
  EN: {
    title: "Funding Requests (Plans & Milestones)",
    description:
      "Review funding goals, campaign length, and milestone budgets before opening a project to micro-funding.",
    filterLabel: "Filter requests by category",
    allRequests: "All Requests",
    queueLabel: "Funding queue",
    listLabel: "Funding requests",
    empty: "No funding requests are waiting.",
    emptyFilter: "No funding requests in this category.",
    selectPrompt: "Select a funding request to review its plan.",
    backToQueue: "Back to queue",
    submitted: "Submitted {date}",
    media: {
      heading: "Media & Visual Evidence Inspector",
      tabsLabel: "Media type",
      banner: "Banner Preview",
      video: "Video ({count})",
      gallery: "Gallery ({count}/{limit})",
      noMedia: "Nothing uploaded here.",
      videoNote: "Preview only — this mock has no video file.",
      size: "{width}×{height}px",
      expand: "View full image: {name}",
      closeViewer: "Close full image",
    },
    details: { heading: "Project Description & Details", characters: "{count} characters" },
    tools: { heading: "Tools & Technologies" },
    team: { heading: "Creator", owner: "Project owner" },
    microFunding: {
      title: "Enable Micro-Funding (Open for Donation)",
      caption: "Allow supporters to back this project starting at {amount}",
    },
    plan: {
      heading: "Funding Plan & Milestones",
      goal: "Target Funding Goal",
      goalCaption: "Min. pledge {amount} · Simulated payment",
      duration: "Campaign Duration",
      days: "{count} Days",
      durationCaption: "Auto-closes when the deadline is reached",
    },
    milestones: {
      heading: "Funding Utilization Plan & Milestones",
      label: "Milestone {index}",
      total: "Milestones total {total} of {goal} goal",
      mismatch: "Milestone budgets do not add up to the goal.",
    },
    actions: {
      reject: "Reject & Comments",
      publish: "Publish Project",
      published: "Published",
      publishedWithFunding: "Published and opened for micro-funding.",
      rejected: "Rejected",
      rejectedNote: "Feedback sent to the creator.",
    },
    rejectDialog: {
      title: "Reject funding request",
      subtitle: "Tell the creator of “{project}” what to fix.",
      reasonsHeading: "Reasons (choose all that apply)",
      reasons: {
        goal_not_justified: "Funding goal is not justified by the plan",
        milestones_unclear: "Milestones are vague or not measurable",
        budget_mismatch: "Milestone budgets do not add up to the goal",
        duration_unrealistic: "Campaign duration is unrealistic",
        ineligible_expenses: "Includes expenses micro-funding cannot cover",
        insufficient_evidence: "Not enough evidence of progress",
        media_quality: "Media is missing, low quality, or breaks guidelines",
      },
      suggestionsLabel: "Suggestions",
      suggestionsPlaceholder: "What should the creator change before resubmitting?",
      close: "Close",
      send: "Send",
      pickReason: "Choose at least one reason.",
    },
  },
  TH: {
    title: "คำขอระดมทุน (แผนและเป้าหมายย่อย)",
    description:
      "ตรวจเป้าหมายการระดมทุน ระยะเวลาแคมเปญ และงบของแต่ละเป้าหมายย่อยก่อนเปิดรับการสนับสนุน",
    filterLabel: "กรองคำขอตามหมวดหมู่",
    allRequests: "คำขอทั้งหมด",
    queueLabel: "คิวคำขอระดมทุน",
    listLabel: "รายการคำขอระดมทุน",
    empty: "ไม่มีคำขอระดมทุนที่รออยู่",
    emptyFilter: "ไม่มีคำขอระดมทุนในหมวดหมู่นี้",
    selectPrompt: "เลือกคำขอระดมทุนเพื่อตรวจแผน",
    backToQueue: "กลับไปที่คิว",
    submitted: "ส่งเมื่อ {date}",
    media: {
      heading: "ตรวจสื่อและหลักฐานภาพ",
      tabsLabel: "ประเภทสื่อ",
      banner: "ภาพแบนเนอร์",
      video: "วิดีโอ ({count})",
      gallery: "แกลเลอรี ({count}/{limit})",
      noMedia: "ยังไม่มีไฟล์ในส่วนนี้",
      videoNote: "ดูตัวอย่างเท่านั้น — ข้อมูลจำลองไม่มีไฟล์วิดีโอ",
      size: "{width}×{height}px",
      expand: "ดูภาพเต็ม: {name}",
      closeViewer: "ปิดภาพเต็ม",
    },
    details: { heading: "รายละเอียดโปรเจกต์", characters: "{count} ตัวอักษร" },
    tools: { heading: "เครื่องมือและเทคโนโลยี" },
    team: { heading: "ผู้สร้าง", owner: "เจ้าของโปรเจกต์" },
    microFunding: {
      title: "เปิดระดมทุนขนาดเล็ก (รับการสนับสนุน)",
      caption: "ให้ผู้สนับสนุนร่วมสนับสนุนโปรเจกต์นี้ได้ตั้งแต่ {amount}",
    },
    plan: {
      heading: "แผนการระดมทุนและเป้าหมายย่อย",
      goal: "เป้าหมายการระดมทุน",
      goalCaption: "สนับสนุนขั้นต่ำ {amount} · ระบบชำระเงินจำลอง",
      duration: "ระยะเวลาแคมเปญ",
      days: "{count} วัน",
      durationCaption: "ปิดรับอัตโนมัติเมื่อครบกำหนด",
    },
    milestones: {
      heading: "แผนการใช้เงินและเป้าหมายย่อย",
      label: "เป้าหมายย่อยที่ {index}",
      total: "รวมทุกเป้าหมายย่อย {total} จากเป้าหมาย {goal}",
      mismatch: "งบของเป้าหมายย่อยรวมกันไม่เท่ากับเป้าหมาย",
    },
    actions: {
      reject: "ปฏิเสธและแสดงความเห็น",
      publish: "เผยแพร่โปรเจกต์",
      published: "เผยแพร่แล้ว",
      publishedWithFunding: "เผยแพร่และเปิดระดมทุนแล้ว",
      rejected: "ปฏิเสธแล้ว",
      rejectedNote: "ส่งความเห็นถึงผู้สร้างแล้ว",
    },
    rejectDialog: {
      title: "ปฏิเสธคำขอระดมทุน",
      subtitle: "บอกผู้สร้าง “{project}” ว่าต้องแก้ไขอะไร",
      reasonsHeading: "เหตุผล (เลือกได้มากกว่าหนึ่งข้อ)",
      reasons: {
        goal_not_justified: "เป้าหมายการระดมทุนไม่สอดคล้องกับแผน",
        milestones_unclear: "เป้าหมายย่อยไม่ชัดเจนหรือวัดผลไม่ได้",
        budget_mismatch: "งบของเป้าหมายย่อยรวมกันไม่เท่ากับเป้าหมาย",
        duration_unrealistic: "ระยะเวลาแคมเปญไม่สมเหตุสมผล",
        ineligible_expenses: "มีค่าใช้จ่ายที่การระดมทุนขนาดเล็กไม่ครอบคลุม",
        insufficient_evidence: "หลักฐานความคืบหน้าไม่เพียงพอ",
        media_quality: "สื่อไม่ครบ คุณภาพต่ำ หรือผิดข้อกำหนด",
      },
      suggestionsLabel: "ข้อเสนอแนะ",
      suggestionsPlaceholder: "ผู้สร้างควรแก้ไขอะไรก่อนส่งใหม่",
      close: "ปิด",
      send: "ส่ง",
      pickReason: "เลือกเหตุผลอย่างน้อยหนึ่งข้อ",
    },
  },
};
