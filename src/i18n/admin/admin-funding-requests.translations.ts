import type { AdminEvidenceLinksCopy } from "@/components/admin/shared/review/EvidenceLinks";
import type { AdminQueueOverviewCopy } from "@/components/admin/shared/review/AdminQueueOverview";
import type { AdminFundingRejectionReason } from "@/types/admin/funding-requests";
import type { SupportedLocale } from "@/types/shared";

/** `/admin/funding-requests` copy. Project content itself comes from the API. */
export interface AdminFundingRequestsTranslations {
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
    /** Gallery carousel. */
    previous: string;
    next: string;
    /** `{index}` / `{count}` — the badge on the large image. */
    position: string;
    /** `{index}` / `{count}` — spoken version of the badge. */
    positionLabel: string;
    thumbnailsLabel: string;
    /** `{index}` / `{name}` (image alt text). */
    showImage: string;
  };
  details: { heading: string; /** `{count}` */ characters: string };
  tools: { heading: string };
  links: AdminEvidenceLinksCopy;
  team: { heading: string; owner: string };
  microFunding: { title: string; /** `{amount}` */ caption: string };
  plan: {
    heading: string;
    goal: string;
    /** `{amount}` */
    goalCaption: string;
    /** `funding_rounds.closes_at` */
    endDate: string;
    endDateCaption: string;
  };
  milestones: {
    heading: string;
    /** `{index}` */
    label: string;
    /** Label of the sum row under the milestones. */
    total: string;
    /** `{goal}` */
    ofGoal: string;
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
    filterLabel: "Filter requests by category",
    allRequests: "All Requests",
    queueLabel: "Funding queue",
    listLabel: "Funding requests",
    empty: "No funding requests are waiting.",
    emptyFilter: "No funding requests in this category.",
    overview: {
      title: "Select a funding request to start reviewing",
      description: "Pick one from the list, or start with the request that has waited longest.",
      waiting: "Waiting",
      oldest: "Oldest request",
      byCategory: "By category",
      checklistHeading: "What to check",
      checklist: [
        "The funding goal and minimum pledge are realistic",
        "Milestones show how the money will be used",
        "Media and description match the funding plan",
      ],
      start: "Review oldest request",
    },
    backToQueue: "Back to queue",
    submitted: "Submitted {date}",
    media: {
      heading: "Media",
      tabsLabel: "Media type",
      banner: "Banner Preview",
      video: "Video ({count})",
      gallery: "Gallery ({count}/{limit})",
      noMedia: "Nothing uploaded here.",
      videoNote: "Preview only — this mock has no video file.",
      size: "{width}×{height}px",
      expand: "View full image: {name}",
      closeViewer: "Close full image",
      previous: "Previous image",
      next: "Next image",
      position: "{index} / {count}",
      positionLabel: "Image {index} of {count}",
      thumbnailsLabel: "Gallery images",
      showImage: "Show image {index}: {name}",
    },
    details: { heading: "Project Description", characters: "{count} characters" },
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
    team: { heading: "Creator", owner: "Project owner" },
    microFunding: {
      title: "Enable Micro-Funding (Open for Donation)",
      caption: "Allow supporters to back this project starting at {amount}",
    },
    plan: {
      heading: "Funding plan",
      goal: "Target Funding Goal",
      goalCaption: "Min. pledge {amount} · Simulated payment",
      endDate: "Campaign End Date",
      endDateCaption: "Auto-closes when the deadline is reached",
    },
    milestones: {
      heading: "Milestones",
      label: "Milestone {index}",
      total: "Milestones total",
      ofGoal: "of {goal} goal",
      mismatch: "Milestone budgets do not add up to the goal.",
    },
    actions: {
      reject: "Reject & Comments",
      publish: "Approve",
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
    filterLabel: "กรองคำขอตามหมวดหมู่",
    allRequests: "คำขอทั้งหมด",
    queueLabel: "คิวคำขอระดมทุน",
    listLabel: "รายการคำขอระดมทุน",
    empty: "ไม่มีคำขอระดมทุนที่รออยู่",
    emptyFilter: "ไม่มีคำขอระดมทุนในหมวดหมู่นี้",
    overview: {
      title: "เลือกคำขอระดมทุนเพื่อเริ่มตรวจ",
      description: "เลือกจากรายการด้านซ้าย หรือเริ่มจากคำขอที่รอนานที่สุด",
      waiting: "รอตรวจ",
      oldest: "รอนานที่สุด",
      byCategory: "แยกตามหมวดหมู่",
      checklistHeading: "สิ่งที่ต้องตรวจ",
      checklist: [
        "เป้าหมายระดมทุนและยอดสนับสนุนขั้นต่ำสมเหตุสมผล",
        "ไมล์สโตนบอกได้ว่าจะใช้เงินอย่างไร",
        "สื่อและรายละเอียดตรงกับแผนระดมทุน",
      ],
      start: "ตรวจคำขอที่รอนานที่สุด",
    },
    backToQueue: "กลับไปที่คิว",
    submitted: "ส่งเมื่อ {date}",
    media: {
      heading: "สื่อ",
      tabsLabel: "ประเภทสื่อ",
      banner: "ภาพแบนเนอร์",
      video: "วิดีโอ ({count})",
      gallery: "แกลเลอรี ({count}/{limit})",
      noMedia: "ยังไม่มีไฟล์ในส่วนนี้",
      videoNote: "ดูตัวอย่างเท่านั้น — ข้อมูลจำลองไม่มีไฟล์วิดีโอ",
      size: "{width}×{height}px",
      expand: "ดูภาพเต็ม: {name}",
      closeViewer: "ปิดภาพเต็ม",
      previous: "ภาพก่อนหน้า",
      next: "ภาพถัดไป",
      position: "{index} / {count}",
      positionLabel: "ภาพที่ {index} จาก {count}",
      thumbnailsLabel: "ภาพในแกลเลอรี",
      showImage: "แสดงภาพที่ {index}: {name}",
    },
    details: { heading: "รายละเอียดโปรเจกต์", characters: "{count} ตัวอักษร" },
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
    team: { heading: "ผู้สร้าง", owner: "เจ้าของโปรเจกต์" },
    microFunding: {
      title: "เปิดระดมทุนขนาดเล็ก (รับการสนับสนุน)",
      caption: "ให้ผู้สนับสนุนร่วมสนับสนุนโปรเจกต์นี้ได้ตั้งแต่ {amount}",
    },
    plan: {
      heading: "แผนการระดมทุน",
      goal: "เป้าหมายการระดมทุน",
      goalCaption: "สนับสนุนขั้นต่ำ {amount} · ระบบชำระเงินจำลอง",
      endDate: "วันปิดแคมเปญ",
      endDateCaption: "ปิดรับอัตโนมัติเมื่อครบกำหนด",
    },
    milestones: {
      heading: "เป้าหมายย่อย",
      label: "เป้าหมายย่อยที่ {index}",
      total: "รวมทุกเป้าหมายย่อย",
      ofGoal: "จากเป้าหมาย {goal}",
      mismatch: "งบของเป้าหมายย่อยรวมกันไม่เท่ากับเป้าหมาย",
    },
    actions: {
      reject: "ปฏิเสธและแสดงความเห็น",
      publish: "อนุมัติ",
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
