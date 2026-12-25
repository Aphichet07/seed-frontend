import type { SupportedLocale } from "@/types/shared";

/** Sidebar, top bar and login gate copy for `/admin/*`. */
export interface AdminShellTranslations {
  brand: { badge: string; subtitle: string };
  nav: {
    ariaLabel: string;
    sections: { operations: string; approvalQueues: string };
    items: {
      dashboard: string;
      logs: string;
      projectApprovals: string;
      fundingRequests: string;
    };
  };
  drawer: { open: string; close: string; dialogLabel: string };
  /** Desktop sidebar open / close toggle. */
  sidebar: { collapse: string; expand: string };
  /** Log out button under the admin card. */
  account: { logout: string };
  session: { checking: string; redirecting: string };
}

export const ADMIN_SHELL_TRANSLATIONS: Record<SupportedLocale, AdminShellTranslations> = {
  EN: {
    brand: { badge: "Admin", subtitle: "Moderation Console" },
    nav: {
      ariaLabel: "Admin",
      sections: {
        operations: "Operations",
        approvalQueues: "Approval Queues",
      },
      items: {
        dashboard: "Overview",
        logs: "Log",
        projectApprovals: "Project Approvals",
        fundingRequests: "Funding Requests",
      },
    },
    drawer: { open: "Open navigation", close: "Close navigation", dialogLabel: "Admin navigation" },
    sidebar: { collapse: "Close sidebar", expand: "Open sidebar" },
    account: { logout: "Log out" },
    session: { checking: "Checking admin session…", redirecting: "Redirecting to login…" },
  },
  TH: {
    brand: { badge: "แอดมิน", subtitle: "ศูนย์ตรวจสอบเนื้อหา" },
    nav: {
      ariaLabel: "เมนูแอดมิน",
      sections: {
        operations: "ภาพรวมการทำงาน",
        approvalQueues: "คิวรออนุมัติ",
      },
      items: {
        dashboard: "ภาพรวม",
        logs: "บันทึก",
        projectApprovals: "อนุมัติโปรเจกต์",
        fundingRequests: "คำขอระดมทุน",
      },
    },
    drawer: { open: "เปิดเมนู", close: "ปิดเมนู", dialogLabel: "เมนูแอดมิน" },
    sidebar: { collapse: "ปิดแถบเมนู", expand: "เปิดแถบเมนู" },
    account: { logout: "ออกจากระบบ" },
    session: { checking: "กำลังตรวจสอบสิทธิ์แอดมิน…", redirecting: "กำลังพาไปหน้าเข้าสู่ระบบ…" },
  },
};

