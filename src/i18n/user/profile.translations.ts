import type { SupportedLocale } from "@/types/shared";
import type { ProfileTabId } from "@/types/user/profile";

export interface ProfileTranslations {
  nav: {
    explore: string;
    progress: string;
    profile: string;
    createProject: string;
  };
    header: {
      roleBadge: string;
      verifiedSsoBadge: string;
      changePhoto: string;
      nameLabel: string;
      graduationYearLabel: string;
      facultyLabel: string;
      majorLabel: string;
      universityLabel: string;
      studentIdLabel: string;
      stats: {
        totalFunding: string;
        allProjects: string;
        totalLikes: string;
      };
    };
  tabs: Record<ProfileTabId, string>;
  createProjectButton: string;
  placeholderTabs: {
    myProjectsTitle: string;
    myProjectsSubtitle: string;
    savedTitle: string;
    savedSubtitle: string;
    transactionsTitle: string;
    transactionsSubtitle: string;
    goToSettings: string;
  };
  editForm: {
    heading: string;
    subheading: string;
    unsavedBadge: string;
    avatarSection: {
      title: string;
      subtitle: string;
      uploadButton: string;
      uploadingButton: string;
      resetButton: string;
      requirements: string;
      uploadedSuccess: string;
      errorType: string;
      errorSizePrefix: string;
      errorSizeSuffix: string;
      errorGeneric: string;
    };
    portfolioSection: {
      title: string;
      displayNameLabel: string;
      displayNamePlaceholder: string;
      bioLabel: string;
      bioPlaceholder: string;
      charCountSuffix: string;
    };
    skillsSection: {
      title: string;
      subtitle: string;
      inputPlaceholder: string;
      addButton: string;
      suggestedLabel: string;
      maxLimitHint: string;
      emptyState: string;
    };
    contactSection: {
      title: string;
      subtitle: string;
      githubLabel: string;
      githubPlaceholder: string;
      linkedinLabel: string;
      linkedinPlaceholder: string;
      portfolioLabel: string;
      portfolioPlaceholder: string;
      contactEmailLabel: string;
      contactEmailPlaceholder: string;
      publicVisibilityLabel: string;
      publicVisibilityHint: string;
    };
    ssoSection: {
      title: string;
      badge: string;
      notice: string;
      studentIdLabel: string;
      universityEmailLabel: string;
      facultyLabel: string;
      majorLabel: string;
      graduationYearLabel: string;
      universityLabel: string;
    };
    actions: {
      resetChanges: string;
      saveChanges: string;
      saving: string;
      logout: string;
      savedSuccess: string;
      errorDisplayNameRequired: string;
      errorInvalidUrl: string;
      errorInvalidEmail: string;
      errorSaveFailed: string;
    };
  };
}

export const PROFILE_TRANSLATIONS: Record<
  SupportedLocale,
  ProfileTranslations
> = {
  EN: {
    nav: {
      explore: "Explore",
      progress: "Progress",
      profile: "Profile",
      createProject: "+ New Project",
    },
    header: {
      roleBadge: "Student Creator",
      verifiedSsoBadge: "KMUTT SSO Verified",
      changePhoto: "Change photo",
      nameLabel: "Name",
      graduationYearLabel: "Grad Year",
      facultyLabel: "Faculty",
      majorLabel: "Major",
      universityLabel: "University",
      studentIdLabel: "Student ID",
      stats: {
        totalFunding: "Total Funding",
        allProjects: "All Projects",
        totalLikes: "Total Likes",
      },
    },
    tabs: {
      "my-projects": "My Projects",
      "saved-wishlist": "Saved / Wishlist",
      "transactions-log": "Transactions Log",
      settings: "Settings",
    },
    createProjectButton: "Create New Project",
    placeholderTabs: {
      myProjectsTitle: "Your Student Projects",
      myProjectsSubtitle:
        "Manage published projects and funding milestones here once connected.",
      savedTitle: "Saved / Wishlist Projects",
      savedSubtitle:
        "Projects you bookmarked to follow or support will appear here.",
      transactionsTitle: "Micro-Funding Transactions Log",
      transactionsSubtitle:
        "All PromptPay QR support receipts and transaction history will appear here.",
      goToSettings: "Edit Profile Settings",
    },
    editForm: {
      heading: "Profile & Privacy Settings",
      subheading:
        "Manage your student portfolio, skills, contact links, and verified university profile",
      unsavedBadge: "Unsaved changes",
      avatarSection: {
        title: "Profile Photo",
        subtitle:
          "Use a clear portrait so supporters and mentors can recognize your portfolio.",
        uploadButton: "Upload Photo",
        uploadingButton: "Uploading...",
        resetButton: "Reset",
        requirements: "JPG or PNG only · Max size 2MB",
        uploadedSuccess: "Profile photo updated!",
        errorType: "Invalid file format. Please upload a JPG or PNG image only.",
        errorSizePrefix: "File is too large (",
        errorSizeSuffix: "MB). Maximum allowed size is 2MB.",
        errorGeneric: "Unable to upload photo. Please try again.",
      },
      portfolioSection: {
        title: "Portfolio Identity",
        displayNameLabel: "Display Name",
        displayNamePlaceholder: "e.g. Yosapart Raul",
        bioLabel: "About Me / Bio",
        bioPlaceholder:
          "Introduce yourself, what you build, and the kind of student projects you are passionate about...",
        charCountSuffix: "characters",
      },
      skillsSection: {
        title: "Skills & Tools",
        subtitle:
          "Highlight your technical or creative skills so mentors and supporters can discover your strengths.",
        inputPlaceholder: "Type a skill (e.g. React, Blender, IoT) and press Enter",
        addButton: "Add",
        suggestedLabel: "Quick add:",
        maxLimitHint: "Up to 12 skills",
        emptyState: "No skills added yet. Add a skill above to showcase on your portfolio.",
      },
      contactSection: {
        title: "Contact & Portfolio Links",
        subtitle:
          "Add links so supporters, alumni, and recruiters can inspect your work or reach out.",
        githubLabel: "GitHub URL",
        githubPlaceholder: "https://github.com/username",
        linkedinLabel: "LinkedIn URL",
        linkedinPlaceholder: "https://linkedin.com/in/username",
        portfolioLabel: "Personal Website / Portfolio URL",
        portfolioPlaceholder: "https://yourportfolio.dev",
        contactEmailLabel: "Public Contact Email",
        contactEmailPlaceholder: "e.g. yourname@gmail.com",
        publicVisibilityLabel: "Show contact links publicly on my portfolio",
        publicVisibilityHint:
          "Turn off to keep your personal contact email hidden from public visitors.",
      },
      ssoSection: {
        title: "University SSO Information",
        badge: "Locked · Synced from SSO",
        notice:
          "Student ID, Faculty, Major, Graduation Year, and University are verified directly via Microsoft SSO (@kmutt.ac.th) and cannot be edited manually.",
        studentIdLabel: "Student ID",
        universityEmailLabel: "University Email",
        facultyLabel: "Faculty",
        majorLabel: "Major / Department",
        graduationYearLabel: "Graduation Year",
        universityLabel: "University",
      },
      actions: {
        resetChanges: "Discard",
        saveChanges: "Save Changes",
        saving: "Saving...",
        logout: "Log out",
        savedSuccess: "Your profile changes have been saved.",
        errorDisplayNameRequired: "Display Name is required.",
        errorInvalidUrl:
          "Please enter valid URLs starting with https:// or http://.",
        errorInvalidEmail: "Please enter a valid contact email address.",
        errorSaveFailed: "Failed to save profile changes. Please try again.",
      },
    },
  },
  TH: {
    nav: {
      explore: "สำรวจ",
      progress: "ความคืบหน้า",
      profile: "โปรไฟล์",
      createProject: "+ สร้างโปรเจกต์",
    },
    header: {
      roleBadge: "นักศึกษาผู้สร้างผลงาน",
      verifiedSsoBadge: "ยืนยันตัวตน KMUTT SSO แล้ว",
      changePhoto: "เปลี่ยนรูปโปรไฟล์",
      nameLabel: "ชื่อ",
      graduationYearLabel: "ปีที่จบ (ค.ศ.)",
      facultyLabel: "คณะ",
      majorLabel: "สาขา",
      universityLabel: "มหาวิทยาลัย",
      studentIdLabel: "รหัสนักศึกษา",
      stats: {
        totalFunding: "ยอดสนับสนุนรวม",
        allProjects: "โปรเจกต์ทั้งหมด",
        totalLikes: "ถูกใจทั้งหมด",
      },
    },
    tabs: {
      "my-projects": "ผลงานของฉัน",
      "saved-wishlist": "รายการที่บันทึก",
      "transactions-log": "ประวัติธุรกรรม",
      settings: "ตั้งค่าโปรไฟล์",
    },
    createProjectButton: "สร้างโปรเจกต์ใหม่",
    placeholderTabs: {
      myProjectsTitle: "ผลงานนักศึกษาของคุณ",
      myProjectsSubtitle:
        "จัดการโปรเจกต์ที่เผยแพร่และอัปเดต Milestone ของคุณได้ที่แท็บนี้",
      savedTitle: "โปรเจกต์ที่บันทึกไว้",
      savedSubtitle:
        "รายการโปรเจกต์ที่คุณกดบันทึกไว้ติดตามหรือสนับสนุนจะแสดงที่นี่",
      transactionsTitle: "ประวัติการสนับสนุน (Transactions Log)",
      transactionsSubtitle:
        "ใบเสร็จ PromptPay QR และประวัติการสนับสนุนทั้งหมดจะแสดงที่นี่",
      goToSettings: "ไปหน้าแก้ไขโปรไฟล์",
    },
    editForm: {
      heading: "ตั้งค่าโปรไฟล์และความเป็นส่วนตัว",
      subheading:
        "จัดการพอร์ตโฟลิโอนักศึกษา แนะนำตัว ทักษะ ลิงก์ติดต่อ และตรวจสอบข้อมูลมหาวิทยาลัยของคุณ",
      unsavedBadge: "มีการแก้ไขที่ยังไม่บันทึก",
      avatarSection: {
        title: "รูปโปรไฟล์",
        subtitle:
          "ใช้รูปภาพที่ชัดเจนเพื่อให้ผู้สนับสนุนและเมนเทอร์จดจำพอร์ตโฟลิโอของคุณได้ง่าย",
        uploadButton: "อัปโหลดรูปภาพ",
        uploadingButton: "กำลังอัปโหลด...",
        resetButton: "คืนค่าเดิม",
        requirements: "รองรับเฉพาะไฟล์ JPG หรือ PNG · ขนาดไม่เกิน 2MB",
        uploadedSuccess: "อัปเดตรูปโปรไฟล์เรียบร้อยแล้ว!",
        errorType: "ชนิดไฟล์ไม่ถูกต้อง กรุณาอัปโหลดไฟล์ JPG หรือ PNG เท่านั้น",
        errorSizePrefix: "ขนาดไฟล์ใหญ่เกินกำหนด (",
        errorSizeSuffix: "MB) กรุณาใช้ไฟล์ไม่เกิน 2MB",
        errorGeneric: "ไม่สามารถอัปโหลดรูปได้ กรุณาลองใหม่อีกครั้ง",
      },
      portfolioSection: {
        title: "ข้อมูลพอร์ตโฟลิโอ",
        displayNameLabel: "ชื่อที่แสดง (Display Name)",
        displayNamePlaceholder: "เช่น ยศภัทร ราอูล",
        bioLabel: "แนะนำตัว (Bio)",
        bioPlaceholder:
          "เล่าเกี่ยวกับตัวคุณ ความถนัด หรือแนวทางโปรเจกต์ที่คุณกำลังพัฒนา...",
        charCountSuffix: "ตัวอักษร",
      },
      skillsSection: {
        title: "ทักษะและเครื่องมือ (Skills)",
        subtitle:
          "เพิ่มทักษะด้านเทคนิคหรือความคิดสร้างสรรค์เพื่อแสดงบนพอร์ตโฟลิโอของคุณ",
        inputPlaceholder: "พิมพ์ทักษะ (เช่น React, Blender, IoT) แล้วกด Enter",
        addButton: "เพิ่ม",
        suggestedLabel: "เพิ่มด่วน:",
        maxLimitHint: "เพิ่มได้สูงสุด 12 ทักษะ",
        emptyState: "ยังไม่ได้เพิ่มทักษะ ลองเพิ่มทักษะด้านบนเพื่อโชว์บนพอร์ตโฟลิโอของคุณ",
      },
      contactSection: {
        title: "ลิงก์ติดต่อและพอร์ตโฟลิโอ",
        subtitle:
          "ใส่ลิงก์ผลงานหรือช่องทางติดต่อเพื่อให้ผู้สนับสนุน ศิษย์เก่า หรือเมนเทอร์ติดต่อคุณได้",
        githubLabel: "ลิงก์ GitHub",
        githubPlaceholder: "https://github.com/username",
        linkedinLabel: "ลิงก์ LinkedIn",
        linkedinPlaceholder: "https://linkedin.com/in/username",
        portfolioLabel: "เว็บไซต์พอร์ตโฟลิโอส่วนตัว",
        portfolioPlaceholder: "https://yourportfolio.dev",
        contactEmailLabel: "อีเมลติดต่อสาธารณะ",
        contactEmailPlaceholder: "เช่น yourname@gmail.com",
        publicVisibilityLabel: "แสดงลิงก์ติดต่อบนหน้าพอร์ตโฟลิโอสาธารณะ",
        publicVisibilityHint:
          "ปิดสวิตช์หากต้องการซ่อนช่องทางติดต่อส่วนตัวจากผู้เข้าชมทั่วไป",
      },
      ssoSection: {
        title: "ข้อมูลยืนยันตัวตนจากมหาวิทยาลัย (SSO)",
        badge: "ล็อกไว้ · ซิงก์จาก SSO",
        notice:
          "รหัสนักศึกษา คณะ สาขา ปีที่จบ และมหาวิทยาลัย ยืนยันโดยตรงจากระบบ Microsoft SSO (@kmutt.ac.th) จึงไม่สามารถแก้ไขเองได้",
        studentIdLabel: "รหัสนักศึกษา",
        universityEmailLabel: "อีเมลมหาวิทยาลัย",
        facultyLabel: "คณะ",
        majorLabel: "สาขาวิชา / ภาควิชา",
        graduationYearLabel: "ปีที่จบ (ค.ศ.)",
        universityLabel: "มหาวิทยาลัย",
      },
      actions: {
        resetChanges: "ยกเลิกการแก้",
        saveChanges: "บันทึกการเปลี่ยนแปลง",
        saving: "กำลังบันทึก...",
        logout: "ออกจากระบบ",
        savedSuccess: "บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว",
        errorDisplayNameRequired: "กรุณากรอกชื่อที่แสดง (Display Name)",
        errorInvalidUrl:
          "กรุณากรอกลิงก์ให้ถูกต้องโดยขึ้นต้นด้วย https:// หรือ http://",
        errorInvalidEmail: "รูปแบบอีเมลติดต่อไม่ถูกต้อง",
        errorSaveFailed: "ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง",
      },
    },
  },
};
