import type { ProjectFundingStatus } from "@/types/user/explore";
import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";

export interface ExploreTranslations {
  nav: {
    explore: string;
    progress: string;
    profile: string;
  };
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
    imagePlaceholder: string;
  };
  search: {
    placeholder: string;
    button: string;
  };
  filters: {
    sortBy: string;
    category: string;
    fundingRange: string;
    fundingStatus: string;
  };
  results: {
    foundPrefix: string;
    foundSuffix: string;
  };
  card: {
    teamLabel: string;
    fundingLabel: string;
    goalLabel: string;
    likes: string;
    comments: string;
    status: Record<ProjectFundingStatus, string>;
  };
  disciplines: Record<CreatorDisciplineId, string>;
}

export const EXPLORE_TRANSLATIONS: Record<SupportedLocale, ExploreTranslations> =
  {
    EN: {
      nav: {
        explore: "Explore",
        progress: "Progress",
        profile: "Profile",
      },
      hero: {
        badge: "Verified University Showcase & Micro-Funding Platform",
        heading: "Discover & Back Student Innovations You Trust",
        subtitle:
          "Explore verified university projects, inspect real source code & prototypes, and empower young creators with micro-funding starting at just 20 THB.",
        imagePlaceholder: "Image",
      },
      search: {
        placeholder: "e.g.Project name,Faculty",
        button: "Search",
      },
      filters: {
        sortBy: "Sort By",
        category: "Category",
        fundingRange: "Funding Range",
        fundingStatus: "Funding Status",
      },
      results: {
        foundPrefix: "Found",
        foundSuffix: "Project list",
      },
      card: {
        teamLabel: "Team :",
        fundingLabel: "Funding",
        goalLabel: "Goal",
        likes: "Likes",
        comments: "Comments",
        status: {
          funded: "100% Funded",
          open: "Open for Funding",
          closed: "Funding Closed",
        },
      },
      disciplines: {
        "science-tech": "Science / Tech",
        "art-design": "Art / Design",
        "film-animation": "Film / Animation",
        "game-development": "Game Development",
      },
    },
    TH: {
      nav: {
        explore: "สำรวจ",
        progress: "ความคืบหน้า",
        profile: "โปรไฟล์",
      },
      hero: {
        badge: "แพลตฟอร์มโชว์ผลงานมหาวิทยาลัยที่ยืนยันแล้ว & ระดมทุนขนาดเล็ก",
        heading: "ค้นพบและสนับสนุนนวัตกรรมนักศึกษาที่คุณไว้ใจ",
        subtitle:
          "สำรวจโปรเจกต์จากมหาวิทยาลัยที่ผ่านการยืนยัน ตรวจดูซอร์สโค้ดและต้นแบบจริง และร่วมสนับสนุนนักสร้างสรรค์รุ่นใหม่เริ่มต้นเพียง 20 บาท",
        imagePlaceholder: "รูปภาพ",
      },
      search: {
        placeholder: "เช่น ชื่อโปรเจกต์, คณะ",
        button: "ค้นหา",
      },
      filters: {
        sortBy: "เรียงตาม",
        category: "หมวดหมู่",
        fundingRange: "ช่วงเงินทุน",
        fundingStatus: "สถานะการระดมทุน",
      },
      results: {
        foundPrefix: "พบ",
        foundSuffix: "โปรเจกต์",
      },
      card: {
        teamLabel: "ทีม :",
        fundingLabel: "ระดมทุนแล้ว",
        goalLabel: "เป้าหมาย",
        likes: "ถูกใจ",
        comments: "ความคิดเห็น",
        status: {
          funded: "ระดมทุนครบ 100%",
          open: "เปิดรับทุน",
          closed: "ปิดรับทุนแล้ว",
        },
      },
      disciplines: {
        "science-tech": "วิทยาศาสตร์ / เทคโนโลยี",
        "art-design": "ศิลปะ / การออกแบบ",
        "film-animation": "ภาพยนตร์ / แอนิเมชัน",
        "game-development": "พัฒนาเกม",
      },
    },
  };
