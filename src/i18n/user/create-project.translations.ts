import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";

export interface CreateProjectTranslations {
  nav: {
    explore: string;
    progress: string;
    profile: string;
  };
  header: {
    backToProfile: string;
    title: string;
  };
  stepper: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
  basicInfo: {
    sectionTitle: string;
    bannerLabel: string;
    bannerUploadPrompt: string;
    bannerChange: string;
    projectNameLabel: string;
    projectNamePlaceholder: string;
    hookLabel: string;
    hookPlaceholder: string;
    hookMaxHint: string;
    categoryLabel: string;
    nextButton: string;
    errors: {
      bannerRequired: string;
      projectNameRequired: string;
      hookRequired: string;
    };
  };
  comingSoon: {
    title: string;
    subtitle: string;
    backButton: string;
  };
  categories: Record<CreatorDisciplineId, string>;
}

export const CREATE_PROJECT_TRANSLATIONS: Record<
  SupportedLocale,
  CreateProjectTranslations
> = {
  EN: {
    nav: {
      explore: "Explore",
      progress: "Progress",
      profile: "Profile",
    },
    header: {
      backToProfile: "Back To Profile",
      title: "Create Project",
    },
    stepper: {
      step1: "Basic Information & Banner",
      step2: "Upload Media & Details",
      step3: "Teammate & Funding Plan",
      step4: "Verify & Submit",
    },
    basicInfo: {
      sectionTitle: "Basic Information & Banner",
      bannerLabel: "Banner Image",
      bannerUploadPrompt: "Click to Upload Image",
      bannerChange: "Change Image",
      projectNameLabel: "Project Name",
      projectNamePlaceholder: "e.g. Wongnok / Siam Kingdom Historical Board Game",
      hookLabel: "Hook",
      hookPlaceholder:
        "e.g. Educational strategy board game featuring hand-illustrated character cards for...",
      hookMaxHint: "Max 150 characters",
      categoryLabel: "Category",
      nextButton: "Next : Upload Media & Details",
      errors: {
        bannerRequired: "Please upload a banner image.",
        projectNameRequired: "Please enter a project name.",
        hookRequired: "Please enter a hook for your project.",
      },
    },
    comingSoon: {
      title: "",
      subtitle: "",
      backButton: "",
    },
    categories: {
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
    header: {
      backToProfile: "กลับไปหน้าโปรไฟล์",
      title: "สร้างโปรเจกต์",
    },
    stepper: {
      step1: "ข้อมูลพื้นฐานและแบนเนอร์",
      step2: "อัปโหลดสื่อและรายละเอียด",
      step3: "ทีมและแผนระดมทุน",
      step4: "ตรวจสอบและส่ง",
    },
    basicInfo: {
      sectionTitle: "ข้อมูลพื้นฐานและแบนเนอร์",
      bannerLabel: "รูปแบนเนอร์",
      bannerUploadPrompt: "คลิกเพื่ออัปโหลดรูป",
      bannerChange: "เปลี่ยนรูป",
      projectNameLabel: "ชื่อโปรเจกต์",
      projectNamePlaceholder: "เช่น วงนก / บอร์ดเกมประวัติศาสตร์อาณาจักรสยาม",
      hookLabel: "คำโปรย",
      hookPlaceholder: "เช่น บอร์ดเกมวางกลยุทธ์เพื่อการเรียนรู้ พร้อมการ์ดตัวละครวาดมือ...",
      hookMaxHint: "สูงสุด 150 ตัวอักษร",
      categoryLabel: "หมวดหมู่",
      nextButton: "ถัดไป : อัปโหลดสื่อและรายละเอียด",
      errors: {
        bannerRequired: "กรุณาอัปโหลดรูปแบนเนอร์",
        projectNameRequired: "กรุณากรอกชื่อโปรเจกต์",
        hookRequired: "กรุณากรอกคำโปรยของโปรเจกต์",
      },
    },
    comingSoon: {
      title: "ขั้นตอนนี้ยังไม่ได้ออกแบบ",
      subtitle: "ฟอร์มของขั้นตอนนี้จะเพิ่มเมื่อแบบพร้อม",
      backButton: "กลับไปข้อมูลพื้นฐาน",
    },
    categories: {
      "science-tech": "วิทยาศาสตร์ / เทคโนโลยี",
      "art-design": "ศิลปะ / การออกแบบ",
      "film-animation": "ภาพยนตร์ / แอนิเมชัน",
      "game-development": "พัฒนาเกม",
    },
  },
};
