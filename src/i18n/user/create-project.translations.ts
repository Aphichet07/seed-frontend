import type { SupportedLocale } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
import type { ProjectStage } from "@/types/user/project-create";

export interface CreateProjectTranslations {
  nav: {
    explore: string;
    progress: string;
    profile: string;
  };
  backToProfile: string;
  pageTitle: string;
  verifiedOnlyNotice: {
    title: string;
    description: string;
    button: string;
  };
  steps: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
  step1: {
    heading: string;
    bannerLabel: string;
    bannerPlaceholder: string;
    bannerHint: string;
    changeBanner: string;
    projectNameLabel: string;
    projectNamePlaceholder: string;
    shortDescLabel: string;
    shortDescPlaceholder: string;
    shortDescMaxHint: string;
    categoryLabel: string;
    categoryPlaceholder: string;
    facultyLabel: string;
    facultyPlaceholder: string;
    academicYearLabel: string;
    academicYearPlaceholder: string;
    nextButton: string;
    errors: {
      titleRequired: string;
      shortDescRequired: string;
      shortDescTooLong: string;
      categoryRequired: string;
    };
  };
  step2: {
    heading: string;
    galleryLabel: string;
    galleryUploadTitle: string;
    galleryUploadSubtitle: string;
    autoResizeBadge: string;
    coverBadge: string;
    setAsCover: string;
    removeImage: string;
    resizingNotice: string;
    videoUrlLabel: string;
    videoUrlPlaceholder: string;
    githubUrlLabel: string;
    githubUrlPlaceholder: string;
    figmaUrlLabel: string;
    figmaUrlPlaceholder: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    descriptionMaxHint: string;
    toolsLabel: string;
    toolsPlaceholder: string;
    toolsHint: string;
    backButton: string;
    nextButton: string;
    errors: {
      invalidType: string;
      fileTooLargePrefix: string;
      fileTooLargeSuffix: string;
      maxImagesReached: string;
      imageLoadFailed: string;
      invalidUrl: string;
    };
  };
  step3: {
    heading: string;
    subtitle: string;
    stageLabel: string;
    stages: Record<ProjectStage, string>;
    fundingGoalLabel: string;
    fundingGoalPlaceholder: string;
    fundingDeadlineLabel: string;
    teammatesLabel: string;
    teammateEmailPlaceholder: string;
    teammateRolePlaceholder: string;
    addTeammateButton: string;
    emptyTeammates: string;
    backButton: string;
    nextButton: string;
  };
  step4: {
    heading: string;
    subtitle: string;
    previewLabel: string;
    noCoverFallback: string;
    checklistTitle: string;
    checklistItems: {
      basicInfo: string;
      mediaUploaded: string;
      coverSelected: string;
      verifiedCreator: string;
    };
    backButton: string;
    submitButton: string;
    submittingButton: string;
    errorGeneric: string;
  };
  categories: Record<CreatorDisciplineId, string>;
  detailPage: {
    publishedBanner: string;
    backToProfile: string;
    createAnother: string;
    notFoundTitle: string;
    notFoundSubtitle: string;
    galleryHeading: string;
    aboutHeading: string;
    linksHeading: string;
    toolsHeading: string;
    fundingGoalLabel: string;
    stageLabel: string;
  };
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
    backToProfile: "Back To Profile",
    pageTitle: "Create Project",
    verifiedOnlyNotice: {
      title: "Verified Student Creators Only",
      description:
        "Only students verified via University Microsoft SSO (@kmutt.ac.th) can create and publish projects on SEEDS.",
      button: "Go to Profile",
    },
    steps: {
      step1: "Basic Information & Banner",
      step2: "Upload Media & Details",
      step3: "Teammate & Funding Plan",
      step4: "Verify & Submit",
    },
    step1: {
      heading: "Basic Information & Banner",
      bannerLabel: "Banner Image",
      bannerPlaceholder: "Click to Upload Banner Image",
      bannerHint: "JPG or PNG only · Max 5MB · Auto-resized automatically",
      changeBanner: "Change Banner",
      projectNameLabel: "Project Name",
      projectNamePlaceholder: "e.g. Wongnok / Siam Kingdom Historical Board Game",
      shortDescLabel: "Short Description / Hook",
      shortDescPlaceholder:
        "e.g. Educational strategy board game featuring hand-illustrated character cards...",
      shortDescMaxHint: "Max 200 characters",
      categoryLabel: "Category",
      categoryPlaceholder: "Select a project category",
      facultyLabel: "Faculty",
      facultyPlaceholder: "e.g. Science",
      academicYearLabel: "Academic Year",
      academicYearPlaceholder: "e.g. Year 3",
      nextButton: "Next : Upload Media & Details",
      errors: {
        titleRequired: "Please enter your project name.",
        shortDescRequired: "Please enter a short description for your project.",
        shortDescTooLong: "Short description must not exceed 200 characters.",
        categoryRequired: "Please select a category.",
      },
    },
    step2: {
      heading: "Upload Media & Details",
      galleryLabel: "Project Gallery Images (Max 10 Pictures)",
      galleryUploadTitle: "Click to Upload Images",
      galleryUploadSubtitle: "JPG, PNG only · Max 5MB/file · Auto-resized",
      autoResizeBadge: "Auto-resized",
      coverBadge: "Cover",
      setAsCover: "Set as Cover",
      removeImage: "Remove",
      resizingNotice: "Optimizing & auto-resizing images...",
      videoUrlLabel: "Presentation Video URL (YouTube / Vimeo Embed)",
      videoUrlPlaceholder: "e.g. https://www.youtube.com/watch?v=...",
      githubUrlLabel: "Evidence Link (GitHub Repo / Deployed URL)",
      githubUrlPlaceholder: "e.g. https://github.com/...",
      figmaUrlLabel: "Design / Prototype Link (Figma)",
      figmaUrlPlaceholder: "e.g. https://figma.com/...",
      descriptionLabel: "Brief Project Description",
      descriptionPlaceholder: "Provide a detailed overview of your project...",
      descriptionMaxHint: "Max 500 characters",
      toolsLabel: "Tools & Technologies Used",
      toolsPlaceholder: "e.g. Python, Next.js, TensorFlow, Figma (comma separated)",
      toolsHint: "Separate multiple tools with commas",
      backButton: "Back",
      nextButton: "Next : Teammate & Funding Plan",
      errors: {
        invalidType: "Only JPG and PNG image files are allowed.",
        fileTooLargePrefix: "File exceeds 5MB limit (",
        fileTooLargeSuffix: "MB). Please choose a smaller image.",
        maxImagesReached: "You can upload a maximum of 10 images per project.",
        imageLoadFailed: "Unable to process this image. Please try another file.",
        invalidUrl: "Please enter valid URLs starting with https:// or http://.",
      },
    },
    step3: {
      heading: "Teammate & Funding Plan",
      subtitle:
        "Set your current project stage, optional micro-funding goal, and invite teammates.",
      stageLabel: "Current Project Stage",
      stages: {
        idea: "Idea",
        prototype: "Prototype",
        mvp: "MVP",
        early_traction: "Early Traction",
        growth: "Growth",
      },
      fundingGoalLabel: "Target Funding Goal (THB, Optional)",
      fundingGoalPlaceholder: "e.g. 3000",
      fundingDeadlineLabel: "Funding Deadline (Optional)",
      teammatesLabel: "Invite Teammates (Optional)",
      teammateEmailPlaceholder: "e.g. friend@kmutt.ac.th",
      teammateRolePlaceholder: "Role (e.g. Designer, Developer)",
      addTeammateButton: "Add",
      emptyTeammates: "Solo creator — you can add teammates anytime later.",
      backButton: "Back",
      nextButton: "Next : Verify & Submit",
    },
    step4: {
      heading: "Verify & Submit",
      subtitle:
        "Review your project details and selected cover image before publishing.",
      previewLabel: "Project Preview",
      noCoverFallback: "No cover image selected",
      checklistTitle: "Submission Checklist",
      checklistItems: {
        basicInfo: "Project name, short description (≤ 200 chars), and category",
        mediaUploaded: "Project gallery images optimized & ready",
        coverSelected: "Cover image selected for Explore feed",
        verifiedCreator: "Verified KMUTT Student Creator identity attached",
      },
      backButton: "Back",
      submitButton: "Publish Project",
      submittingButton: "Publishing...",
      errorGeneric: "Unable to create project. Please try again.",
    },
    categories: {
      "science-tech": "Science / Tech",
      "art-design": "Art / Design",
      "film-animation": "Film & Animation",
      "game-development": "Game Development",
    },
    detailPage: {
      publishedBanner: "Project published successfully! This is your live project page.",
      backToProfile: "Back to Profile",
      createAnother: "+ Create Another Project",
      notFoundTitle: "Project not found",
      notFoundSubtitle:
        "This project may not exist yet or was created in another browser session.",
      galleryHeading: "Project Gallery",
      aboutHeading: "About This Project",
      linksHeading: "Links & Prototypes",
      toolsHeading: "Tools & Technologies",
      fundingGoalLabel: "Funding Goal",
      stageLabel: "Stage",
    },
  },
  TH: {
    nav: {
      explore: "สำรวจ",
      progress: "ความคืบหน้า",
      profile: "โปรไฟล์",
    },
    backToProfile: "กลับไปหน้าโปรไฟล์",
    pageTitle: "สร้างผลงานใหม่",
    verifiedOnlyNotice: {
      title: "สำหรับนักศึกษาที่ยืนยันตัวตนแล้วเท่านั้น",
      description:
        "เฉพาะนักศึกษาที่ยืนยันตัวตนผ่าน University Microsoft SSO (@kmutt.ac.th) เท่านั้นที่สามารถสร้างและเผยแพร่ผลงานบน SEEDS ได้",
      button: "กลับไปหน้าโปรไฟล์",
    },
    steps: {
      step1: "ข้อมูลพื้นฐานและภาพปก",
      step2: "อัปโหลดสื่อและรายละเอียด",
      step3: "ทีมงานและแผนระดมทุน",
      step4: "ตรวจสอบและเผยแพร่",
    },
    step1: {
      heading: "ข้อมูลพื้นฐานและภาพปก",
      bannerLabel: "ภาพแบนเนอร์ (Banner Image)",
      bannerPlaceholder: "คลิกเพื่ออัปโหลดภาพแบนเนอร์",
      bannerHint: "รองรับเฉพาะ JPG / PNG · ไม่เกิน 5MB · ย่อขนาดรูปอัตโนมัติ",
      changeBanner: "เปลี่ยนภาพแบนเนอร์",
      projectNameLabel: "ชื่อผลงาน (Project Name)",
      projectNamePlaceholder: "เช่น Wongnok / บอร์ดเกมประวัติศาสตร์อาณาจักรสยาม",
      shortDescLabel: "คำอธิบายสั้น (Short Description)",
      shortDescPlaceholder:
        "เช่น บอร์ดเกมกลยุทธ์เพื่อการศึกษาพร้อมการ์ดตัวละครวาดมือ...",
      shortDescMaxHint: "ไม่เกิน 200 ตัวอักษร",
      categoryLabel: "หมวดหมู่ (Category)",
      categoryPlaceholder: "เลือกหมวดหมู่ผลงาน",
      facultyLabel: "คณะ (Faculty)",
      facultyPlaceholder: "เช่น วิทยาศาสตร์",
      academicYearLabel: "ชั้นปี (Academic Year)",
      academicYearPlaceholder: "เช่น ปี 3",
      nextButton: "ถัดไป : อัปโหลดสื่อและรายละเอียด",
      errors: {
        titleRequired: "กรุณากรอกชื่อผลงาน",
        shortDescRequired: "กรุณากรอกคำอธิบายสั้นของผลงาน",
        shortDescTooLong: "คำอธิบายสั้นต้องไม่เกิน 200 ตัวอักษร",
        categoryRequired: "กรุณาเลือกหมวดหมู่ผลงาน",
      },
    },
    step2: {
      heading: "อัปโหลดสื่อและรายละเอียด",
      galleryLabel: "รูปประกอบผลงาน (สูงสุด 10 รูป)",
      galleryUploadTitle: "คลิกเพื่ออัปโหลดรูปภาพ",
      galleryUploadSubtitle: "เฉพาะ JPG, PNG · ไม่เกิน 5MB/ไฟล์ · ย่อขนาดอัตโนมัติ",
      autoResizeBadge: "ย่อขนาดอัตโนมัติแล้ว",
      coverBadge: "รูปปก",
      setAsCover: "ตั้งเป็นรูปปก",
      removeImage: "ลบ",
      resizingNotice: "กำลังย่อขนาดและปรับแต่งรูปภาพอัตโนมัติ...",
      videoUrlLabel: "ลิงก์วิดีโอนำเสนอ (YouTube / Vimeo)",
      videoUrlPlaceholder: "เช่น https://www.youtube.com/watch?v=...",
      githubUrlLabel: "ลิงก์หลักฐาน (GitHub Repo / เว็บจริง)",
      githubUrlPlaceholder: "เช่น https://github.com/...",
      figmaUrlLabel: "ลิงก์ต้นแบบดีไซน์ (Figma)",
      figmaUrlPlaceholder: "เช่น https://figma.com/...",
      descriptionLabel: "รายละเอียดผลงานโดยย่อ",
      descriptionPlaceholder: "อธิบายภาพรวมและจุดเด่นของโปรเจกต์คุณ...",
      descriptionMaxHint: "ไม่เกิน 500 ตัวอักษร",
      toolsLabel: "เครื่องมือและเทคโนโลยีที่ใช้",
      toolsPlaceholder: "เช่น Python, Next.js, TensorFlow, Figma (คั่นด้วยจุลภาค)",
      toolsHint: "คั่นแต่ละรายการด้วยเครื่องหมายจุลภาค (,)",
      backButton: "ย้อนกลับ",
      nextButton: "ถัดไป : ทีมงานและแผนระดมทุน",
      errors: {
        invalidType: "รองรับเฉพาะไฟล์รูปภาพ JPG และ PNG เท่านั้น",
        fileTooLargePrefix: "ขนาดไฟล์เกิน 5MB (",
        fileTooLargeSuffix: "MB) กรุณาเลือกไฟล์ที่เล็กกว่า",
        maxImagesReached: "อัปโหลดรูปประกอบได้สูงสุด 10 รูปต่อผลงาน",
        imageLoadFailed: "ไม่สามารถประมวลผลรูปนี้ได้ กรุณาลองไฟล์อื่น",
        invalidUrl: "กรุณากรอกลิงก์ให้ถูกต้องโดยขึ้นต้นด้วย https:// หรือ http://",
      },
    },
    step3: {
      heading: "ทีมงานและแผนระดมทุน",
      subtitle:
        "ระบุระยะปัจจุบันของโปรเจกต์ เป้าหมายทุน (ไม่บังคับ) และเชิญสมาชิกทีม",
      stageLabel: "ระยะปัจจุบันของโปรเจกต์",
      stages: {
        idea: "ไอเดีย (Idea)",
        prototype: "ต้นแบบ (Prototype)",
        mvp: "MVP",
        early_traction: "เริ่มมีผู้ใช้จริง",
        growth: "กำลังเติบโต",
      },
      fundingGoalLabel: "เป้าหมายการระดมทุน (บาท, ไม่บังคับ)",
      fundingGoalPlaceholder: "เช่น 3000",
      fundingDeadlineLabel: "วันสิ้นสุดการระดมทุน (ไม่บังคับ)",
      teammatesLabel: "เชิญสมาชิกทีม (ไม่บังคับ)",
      teammateEmailPlaceholder: "เช่น friend@kmutt.ac.th",
      teammateRolePlaceholder: "ตำแหน่ง (เช่น Designer, Developer)",
      addTeammateButton: "เพิ่ม",
      emptyTeammates: "ทำคนเดียว — สามารถเพิ่มสมาชิกทีมภายหลังได้ตลอดเวลา",
      backButton: "ย้อนกลับ",
      nextButton: "ถัดไป : ตรวจสอบและเผยแพร่",
    },
    step4: {
      heading: "ตรวจสอบและเผยแพร่",
      subtitle: "ตรวจสอบข้อมูลผลงานและรูปปกที่เลือกก่อนกดเผยแพร่จริง",
      previewLabel: "ตัวอย่างการ์ดผลงาน",
      noCoverFallback: "ยังไม่ได้เลือกรูปปก",
      checklistTitle: "ความพร้อมก่อนเผยแพร่",
      checklistItems: {
        basicInfo: "กรอกชื่อผลงาน คำอธิบายสั้น (≤ 200 ตัวอักษร) และหมวดหมู่ครบแล้ว",
        mediaUploaded: "อัปโหลดและย่อขนาดรูปประกอบเรียบร้อยแล้ว",
        coverSelected: "เลือกรูปปกสำหรับแสดงผลบนหน้า Explore แล้ว",
        verifiedCreator: "แนบสถานะยืนยันตัวตนนักศึกษา KMUTT เรียบร้อย",
      },
      backButton: "ย้อนกลับ",
      submitButton: "เผยแพร่ผลงาน",
      submittingButton: "กำลังบันทึกและเผยแพร่...",
      errorGeneric: "ไม่สามารถสร้างผลงานได้ กรุณาลองใหม่อีกครั้ง",
    },
    categories: {
      "science-tech": "วิทยาศาสตร์ / เทคโนโลยี",
      "art-design": "ศิลปะ / การออกแบบ",
      "film-animation": "ภาพยนตร์และแอนิเมชัน",
      "game-development": "การพัฒนาเกม",
    },
    detailPage: {
      publishedBanner: "เผยแพร่ผลงานสำเร็จแล้ว! นี่คือหน้าผลงานของคุณ",
      backToProfile: "กลับไปหน้าโปรไฟล์",
      createAnother: "+ สร้างผลงานเพิ่ม",
      notFoundTitle: "ไม่พบผลงานนี้",
      notFoundSubtitle:
        "ผลงานนี้อาจยังไม่ได้เผยแพร่ หรือถูกสร้างไว้ในเบราว์เซอร์อื่น",
      galleryHeading: "แกลเลอรีรูปประกอบ",
      aboutHeading: "รายละเอียดผลงาน",
      linksHeading: "ลิงก์และต้นแบบ",
      toolsHeading: "เครื่องมือและเทคโนโลยี",
      fundingGoalLabel: "เป้าหมายทุน",
      stageLabel: "ระยะโปรเจกต์",
    },
  },
};
