import type {
  AdminSupporterPersona,
  AdminUserProjectStatus,
  AdminUserRole,
} from "@/types/admin/users";
import type { SupportedLocale } from "@/types/shared";

/** `/admin/users` copy. Names, e-mails and faculties come from the API. */
export interface AdminUsersTranslations {
  title: string;
  description: string;
  filters: { label: string; all: string };
  roles: Record<AdminUserRole, string>;
  listLabel: string;
  empty: string;
  selectPrompt: string;
  backToList: string;
  /** `{time}` = compact relative time ("12m ago"). */
  activity: { active: string; suspended: string; never: string };
  badges: { verified: string; unverified: string; suspended: string };
  /** `{year}` = year of study. */
  yearShort: string;
  /** `{date}` = calendar date. */
  joined: string;
  authenticity: {
    studentTitle: string;
    /** `{domain}` = e-mail domain. */
    validDomain: string;
    domainMismatch: string;
    studentPending: string;
    supporterTitle: string;
    emailVerified: string;
    emailUnverified: string;
    email: string;
  };
  profile: {
    heading: string;
    university: string;
    academicYear: string;
    /** `{year}` = year of study. */
    yearValue: string;
    facultyMajor: string;
    city: string;
    persona: string;
    organization: string;
    interests: string;
    noInterests: string;
    notProvided: string;
  };
  personas: Record<AdminSupporterPersona, string>;
  performance: {
    heading: string;
    projectsSubmitted: string;
    totalRaised: string;
    totalBackers: string;
    projectsBacked: string;
    totalContributed: string;
    savedProjects: string;
  };
  projects: {
    ownedHeading: string;
    backedHeading: string;
    empty: string;
    /** `{amount}` raised so far, `{percent}` of the goal. */
    raised: string;
    /** `{amount}` raised with no goal set. */
    raisedNoGoal: string;
    /** `{amount}` this supporter paid. */
    contributed: string;
    status: Record<AdminUserProjectStatus, string>;
  };
  actions: { suspend: string; reactivate: string; suspendedNote: string };
  suspendDialog: {
    /** `{name}` = display name. */
    title: string;
    body: string;
    cancel: string;
    confirm: string;
    close: string;
  };
}

export const ADMIN_USERS_TRANSLATIONS: Record<SupportedLocale, AdminUsersTranslations> = {
  EN: {
    title: "Users & Verification",
    description:
      "Manage student authenticity (.ac.th), supporter accounts, roles, and platform access.",
    filters: { label: "Filter users by role", all: "All Users" },
    roles: { student: "Student Creator", general: "Supporter" },
    listLabel: "Users",
    empty: "No users match this filter.",
    selectPrompt: "Select a user to review their profile and verification.",
    backToList: "Back to users",
    activity: { active: "Active {time}", suspended: "Suspended {time}", never: "Never signed in" },
    badges: { verified: "Verified", unverified: "Unverified", suspended: "Suspended" },
    yearShort: "Year {year}",
    joined: "Joined {date}",
    authenticity: {
      studentTitle: "University Domain & Authenticity Check",
      validDomain: "@{domain} — Valid University Domain",
      domainMismatch: "E-mail is not on the university domain",
      studentPending: "Student status not verified yet",
      supporterTitle: "Email Verification",
      emailVerified: "Email address verified",
      emailUnverified: "Email address not verified",
      email: "Email",
    },
    profile: {
      heading: "Profile Details",
      university: "University",
      academicYear: "Academic Year",
      yearValue: "Year {year}",
      facultyMajor: "Faculty & Major",
      city: "City",
      persona: "Supporter Type",
      organization: "Organization & Role",
      interests: "Category Interests:",
      noInterests: "None selected",
      notProvided: "Not provided",
    },
    personas: {
      angel_investor: "Angel Investor",
      mentor: "Mentor",
      corporate: "Corporate",
      government_officer: "Government Officer",
      other: "Other",
    },
    performance: {
      heading: "Performance & Activity Summary",
      projectsSubmitted: "Projects Submitted",
      totalRaised: "Total Funding Raised",
      totalBackers: "Total Backers",
      projectsBacked: "Projects Backed",
      totalContributed: "Total Contributed",
      savedProjects: "Saved Projects",
    },
    projects: {
      ownedHeading: "Associated Projects",
      backedHeading: "Backed Projects",
      empty: "No projects yet.",
      raised: "{amount} Raised ({percent}%)",
      raisedNoGoal: "{amount} Raised",
      contributed: "{amount} contributed",
      status: {
        funding_open: "Open for Funding",
        funding_review: "Funding Review",
        pending_review: "Credibility Review",
        draft: "Draft",
      },
    },
    actions: {
      suspend: "Suspend Account",
      reactivate: "Reactivate Account",
      suspendedNote: "This account can't sign in until it is reactivated.",
    },
    suspendDialog: {
      title: "Suspend {name}?",
      body: "They will be signed out and can't sign in, submit projects or back projects until an admin reactivates the account.",
      cancel: "Cancel",
      confirm: "Suspend Account",
      close: "Close",
    },
  },
  TH: {
    title: "ผู้ใช้งานและการยืนยันตัวตน",
    description: "จัดการการยืนยันนักศึกษา (.ac.th) บัญชีผู้สนับสนุน บทบาท และสิทธิ์การใช้งาน",
    filters: { label: "กรองผู้ใช้ตามบทบาท", all: "ผู้ใช้ทั้งหมด" },
    roles: { student: "นักศึกษาผู้สร้างผลงาน", general: "ผู้สนับสนุน" },
    listLabel: "ผู้ใช้งาน",
    empty: "ไม่มีผู้ใช้ในตัวกรองนี้",
    selectPrompt: "เลือกผู้ใช้เพื่อดูโปรไฟล์และการยืนยันตัวตน",
    backToList: "กลับไปที่รายชื่อผู้ใช้",
    activity: { active: "ใช้งาน {time}", suspended: "ระงับ {time}", never: "ยังไม่เคยเข้าสู่ระบบ" },
    badges: { verified: "ยืนยันแล้ว", unverified: "ยังไม่ยืนยัน", suspended: "ถูกระงับ" },
    yearShort: "ปี {year}",
    joined: "เข้าร่วมเมื่อ {date}",
    authenticity: {
      studentTitle: "ตรวจสอบโดเมนมหาวิทยาลัยและตัวตน",
      validDomain: "@{domain} — โดเมนมหาวิทยาลัยถูกต้อง",
      domainMismatch: "อีเมลไม่ได้อยู่บนโดเมนของมหาวิทยาลัย",
      studentPending: "ยังไม่ได้ยืนยันสถานะนักศึกษา",
      supporterTitle: "การยืนยันอีเมล",
      emailVerified: "ยืนยันอีเมลแล้ว",
      emailUnverified: "ยังไม่ได้ยืนยันอีเมล",
      email: "อีเมล",
    },
    profile: {
      heading: "ข้อมูลโปรไฟล์",
      university: "มหาวิทยาลัย",
      academicYear: "ชั้นปี",
      yearValue: "ปี {year}",
      facultyMajor: "คณะและสาขา",
      city: "เมือง",
      persona: "ประเภทผู้สนับสนุน",
      organization: "องค์กรและตำแหน่ง",
      interests: "หมวดหมู่ที่สนใจ:",
      noInterests: "ยังไม่ได้เลือก",
      notProvided: "ไม่ได้ระบุ",
    },
    personas: {
      angel_investor: "นักลงทุนอิสระ (Angel)",
      mentor: "ที่ปรึกษา",
      corporate: "องค์กรเอกชน",
      government_officer: "เจ้าหน้าที่รัฐ",
      other: "อื่น ๆ",
    },
    performance: {
      heading: "สรุปผลงานและกิจกรรม",
      projectsSubmitted: "โปรเจกต์ที่ส่ง",
      totalRaised: "ยอดระดมทุนรวม",
      totalBackers: "ผู้สนับสนุนทั้งหมด",
      projectsBacked: "โปรเจกต์ที่สนับสนุน",
      totalContributed: "ยอดสนับสนุนรวม",
      savedProjects: "โปรเจกต์ที่บันทึกไว้",
    },
    projects: {
      ownedHeading: "โปรเจกต์ที่เกี่ยวข้อง",
      backedHeading: "โปรเจกต์ที่สนับสนุน",
      empty: "ยังไม่มีโปรเจกต์",
      raised: "ระดมได้ {amount} ({percent}%)",
      raisedNoGoal: "ระดมได้ {amount}",
      contributed: "สนับสนุน {amount}",
      status: {
        funding_open: "เปิดระดมทุน",
        funding_review: "รอตรวจแผนระดมทุน",
        pending_review: "รอตรวจความน่าเชื่อถือ",
        draft: "ฉบับร่าง",
      },
    },
    actions: {
      suspend: "ระงับบัญชี",
      reactivate: "เปิดใช้งานบัญชีอีกครั้ง",
      suspendedNote: "บัญชีนี้เข้าสู่ระบบไม่ได้จนกว่าจะเปิดใช้งานอีกครั้ง",
    },
    suspendDialog: {
      title: "ระงับบัญชีของ {name}?",
      body: "ผู้ใช้จะถูกออกจากระบบ และเข้าสู่ระบบ ส่งโปรเจกต์ หรือสนับสนุนโปรเจกต์ไม่ได้ จนกว่าแอดมินจะเปิดใช้งานบัญชีอีกครั้ง",
      cancel: "ยกเลิก",
      confirm: "ระงับบัญชี",
      close: "ปิด",
    },
  },
};
