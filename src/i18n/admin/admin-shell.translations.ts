import type { SupportedLocale } from "@/types/shared";

/** Sidebar, top bar and login gate copy for `/admin/*`. */
export interface AdminShellTranslations {
  brand: { badge: string; subtitle: string };
  nav: {
    ariaLabel: string;
    sections: { operations: string; approvalQueues: string; management: string };
    items: {
      dashboard: string;
      projectApprovals: string;
      fundingRequests: string;
      users: string;
    };
  };
  drawer: { open: string; close: string; dialogLabel: string };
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
        management: "Management",
      },
      items: {
        dashboard: "Dashboard Overview",
        projectApprovals: "Project Approvals",
        fundingRequests: "Funding Requests",
        users: "Users",
      },
    },
    drawer: { open: "Open navigation", close: "Close navigation", dialogLabel: "Admin navigation" },
    session: { checking: "Checking admin session…", redirecting: "Redirecting to login…" },
  },
  TH: {
    brand: { badge: "แอดมิน", subtitle: "ศูนย์ตรวจสอบเนื้อหา" },
    nav: {
      ariaLabel: "เมนูแอดมิน",
      sections: {
        operations: "ภาพรวมการทำงาน",
        approvalQueues: "คิวรออนุมัติ",
        management: "การจัดการ",
      },
      items: {
        dashboard: "ภาพรวมแดชบอร์ด",
        projectApprovals: "อนุมัติโปรเจกต์",
        fundingRequests: "คำขอระดมทุน",
        users: "ผู้ใช้งาน",
      },
    },
    drawer: { open: "เปิดเมนู", close: "ปิดเมนู", dialogLabel: "เมนูแอดมิน" },
    session: { checking: "กำลังตรวจสอบสิทธิ์แอดมิน…", redirecting: "กำลังพาไปหน้าเข้าสู่ระบบ…" },
  },
};

