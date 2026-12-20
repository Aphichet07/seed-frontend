import type {
  CreatorDisciplineId,
  PortfolioTabId,
  SupportedLocale,
} from "@/types/user/landing";

export interface LandingTranslations {
  nav: {
    impact: string;
    showcase: string;
    features: string;
    signUp: string;
    logIn: string;
  };
  hero: {
    verifiedBadge: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineLine3: string;
    subtitleLead: string;
    subtitleHighlight: string;
    subtitleMiddle: string;
    subtitleAmount: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollDown: string;
    floatingVerified: string;
    floatingMicroFundTitle: string;
    floatingMicroFundSub: string;
  };
  impact: {
    liveBanner: string;
    ctaLink: string;
    metrics: Record<
      string,
      {
        label: string;
        sublabel: string;
        suffix?: string;
      }
    >;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    disciplines: Record<CreatorDisciplineId, string>;
    verificationHeading: string;
    totalFunding: string;
    allProjects: string;
    totalLikes: string;
    openForFunding: string;
    raisedOf: string;
    goalWord: string;
    milestonesHeading: string;
    milestoneStatus: {
      done: string;
      "in-progress": string;
      upcoming: string;
    };
    customTier: string;
    customPlaceholder: string;
    backWithPromptPay: string;
    instantQrCaption: string;
    tabs: Record<PortfolioTabId, string>;
  };
  features: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cards: {
      creators: {
        badgeText: string;
        title: string;
        description: string;
        bullets: { title: string; description: string }[];
        ctaLabel: string;
      };
      supporters: {
        badgeText: string;
        title: string;
        description: string;
        bullets: { title: string; description: string }[];
        ctaLabel: string;
      };
    };
  };
  footer: {
    tagline: string;
    verifiedBadge: string;
    platformTitle: string;
    forCreatorsTitle: string;
    forSupportersTitle: string;
    links: {
      liveImpact: string;
      talentShowcase: string;
      userResearch: string;
      exploreProjects: string;
      createProject: string;
      studentVerification: string;
      privacyWatermarks: string;
      microFunding: string;
      supporterLogin: string;
      milestoneTracking: string;
      privacyPolicy: string;
      termsOfService: string;
      universityGuidelines: string;
    };
    copyright: string;
  };
}

export const LANDING_TRANSLATIONS: Record<SupportedLocale, LandingTranslations> =
  {
    EN: {
      nav: {
        impact: "Impact",
        showcase: "Show case",
        features: "Features",
        signUp: "Sign up",
        logIn: "Log in",
      },
      hero: {
        verifiedBadge: "Verified University Showcase & Micro-Funding Platform",
        headlineLine1: "Where Student Ideas",
        headlineAccent: "Grow Into Real-World",
        headlineLine3: "Impact.",
        subtitleLead: "Discover ",
        subtitleHighlight: "verified university startups",
        subtitleMiddle:
          " before the market does. Inspect real prototypes and back high-potential student founders starting at ",
        subtitleAmount: "20 THB.",
        ctaPrimary: "Explore Student Projects",
        ctaSecondary: "How it work ?",
        scrollDown: "Scroll down",
        floatingVerified: "100% Admin-Verified Student",
        floatingMicroFundTitle: "Micro-Fund from 20 THB",
        floatingMicroFundSub: "Instant PromptPay QR • Track receipts",
      },
      impact: {
        liveBanner:
          "Live University Micro-Funding Impact — Transparent from Day 1",
        ctaLink: "Back a student project from 20 THB",
        metrics: {
          "min-support": {
            label: "Starting Micro-Support",
            sublabel: "Bite-sized PromptPay QR tiers anyone can back",
          },
          "verified-projects": {
            label: "Verified Student Projects",
            sublabel: "Checked with university ID & real prototypes",
          },
          "funding-raised": {
            label: "Micro-Funding Raised",
            sublabel: "Directly powering student prototypes & theses",
          },
          transparency: {
            label: "Milestone Transparency",
            sublabel: "Public devlogs, GitHub/Figma links & receipts",
          },
        },
      },
      showcase: {
        eyebrow: "VERIFIED CREATOR PROFILE",
        heading: "Every seed comes with proof.",
        subtitle:
          "See who the student is, what has been checked, and exactly where each baht goes before you back a project.",
        disciplines: {
          "science-tech": "Science / Tech",
          "art-design": "Art / Design",
          "film-animation": "Film / Animation",
          "game-development": "Game Development",
        },
        verificationHeading: "VERIFICATION",
        totalFunding: "Total funding",
        allProjects: "Projects",
        totalLikes: "Likes",
        openForFunding: "Open for funding",
        raisedOf: "raised of",
        goalWord: "goal",
        milestonesHeading: "MILESTONES",
        milestoneStatus: {
          done: "Done",
          "in-progress": "In progress",
          upcoming: "Upcoming",
        },
        customTier: "Custom",
        customPlaceholder: "Amount (฿)",
        backWithPromptPay: "Back with PromptPay QR",
        instantQrCaption: "Instant QR · receipt saved to your transaction log",
        tabs: {
          "my-projects": "My Projects",
          "saved-wishlist": "Saved / Wishlist",
          "transactions-log": "Transactions Log",
          settings: "Settings",
        },
      },
      features: {
        eyebrow: "Designed from User Research",
        heading: "Built for Student Creators & Micro-Supporters",
        subtitle:
          "Addressing the core barriers discovered from 102 university respondents",
        cards: {
          creators: {
            badgeText: "For Student Creators (Years 1–4 & Alumni ≤ 2 Yrs)",
            title: "Turn Classroom Assignments into Funded Portfolios",
            description:
              "No more complex grant paperwork (37.3% pain point) or fear of idea theft. Showcase your work with full privacy control.",
            bullets: [
              {
                title: "4-Step Guided Creation:",
                description:
                  "Simple progressive wizard with clear media rules (up to 10 images ≤ 5MB + YouTube/Vimeo embed).",
              },
              {
                title: "Privacy & Copyright Protection:",
                description:
                  "Toggle personal contact visibility and apply automatic ownership watermarks.",
              },
              {
                title: "Traceable Approval Status:",
                description:
                  "Real-time dashboard badges (Open for Funding, Pending Admin, or Revision Feedback).",
              },
            ],
            ctaLabel: "Create Your Project",
          },
          supporters: {
            badgeText: "For Supporters, Alumni & Mentors",
            title: "Back Real Projects with 100% Transparency",
            description:
              "Built for micro-funders: verify source code and prototypes in seconds, support with Bite-sized Tiers, and track every milestone.",
            bullets: [
              {
                title: "Verified Evidence Links:",
                description:
                  "Inspect real GitHub repositories, Figma prototypes, and admin-approved credentials before backing.",
              },
              {
                title: "Bite-Sized Micro-Funding:",
                description:
                  "Quick-select 20 THB, 50 THB, 100 THB or custom amounts via simulated PromptPay QR.",
              },
              {
                title: "Dedicated Progress & Contact Hub:",
                description:
                  "Follow milestone timelines, view expense receipts, and message student teams directly.",
              },
            ],
            ctaLabel: "Explore Project",
          },
        },
      },
      footer: {
        tagline:
          "Verified university showcase and micro-funding platform connecting student creators with alumni, mentors, and micro-supporters starting from just 20 THB.",
        verifiedBadge: "Verified Student & Milestone Transparency",
        platformTitle: "Platform",
        forCreatorsTitle: "For Creators",
        forSupportersTitle: "For Supporters",
        links: {
          liveImpact: "Live Impact",
          talentShowcase: "Talent Showcase",
          userResearch: "User Research Features",
          exploreProjects: "Explore Projects",
          createProject: "Create Your Project",
          studentVerification: "Student Verification",
          privacyWatermarks: "Privacy & Watermarks",
          microFunding: "20 THB Micro-Funding",
          supporterLogin: "Supporter Log in",
          milestoneTracking: "Milestone Tracking",
          privacyPolicy: "Privacy Policy",
          termsOfService: "Terms of Service",
          universityGuidelines: "University Guidelines",
        },
        copyright: "SEEDS Platform. All rights reserved.",
      },
    },
    TH: {
      nav: {
        impact: "ผลลัพธ์",
        showcase: "ผลงานนักศึกษา",
        features: "ฟีเจอร์",
        signUp: "สมัครสมาชิก",
        logIn: "เข้าสู่ระบบ",
      },
      hero: {
        verifiedBadge:
          "แพลตฟอร์มแสดงผลงานนักศึกษาที่ยืนยันตัวตน & Micro-Funding",
        headlineLine1: "เปลี่ยนไอเดียนักศึกษา",
        headlineAccent: "ให้เติบโตสู่การใช้งานจริง",
        headlineLine3: "อย่างยั่งยืน",
        subtitleLead: "ค้นพบ ",
        subtitleHighlight: "สตาร์ทอัพนักศึกษายุคใหม่",
        subtitleMiddle:
          " ก่อนตลาด ตรวจสอบต้นแบบจริง และร่วมสนับสนุนผู้ก่อตั้งรุ่นใหม่ได้ตั้งแต่ ",
        subtitleAmount: "20 บาท",
        ctaPrimary: "สำรวจโปรเจกต์นักศึกษา",
        ctaSecondary: "ทำงานอย่างไร ?",
        scrollDown: "Scroll down",
        floatingVerified: "ยืนยันตัวตนนักศึกษา 100%",
        floatingMicroFundTitle: "ร่วมสนับสนุนเริ่มต้น 20 บาท",
        floatingMicroFundSub: "สแกน PromptPay QR • ตรวจใบเสร็จได้",
      },
      impact: {
        liveBanner: "สถิติการสนับสนุนผลงานนักศึกษา — โปร่งใสตรวจสอบได้ตั้งแต่วันแรก",
        ctaLink: "ร่วมสนับสนุนโปรเจกต์นักศึกษาเริ่มต้น 20 บาท",
        metrics: {
          "min-support": {
            label: "เริ่มต้นสนับสนุนเพียง",
            sublabel: "เลือกสนับสนุนผ่าน PromptPay QR ได้ง่ายๆ",
            suffix: " บาท",
          },
          "verified-projects": {
            label: "โปรเจกต์ที่ยืนยันตัวตนแล้ว",
            sublabel: "ตรวจสอบบัตรนักศึกษาและต้นแบบจริงทุกชิ้น",
          },
          "funding-raised": {
            label: "ยอดระดมทุนสะสม",
            sublabel: "ส่งตรงถึงต้นแบบและโปรเจกต์จบของนักศึกษา",
          },
          transparency: {
            label: "ความโปร่งใสทุก Milestone",
            sublabel: "ดู Devlog, ลิงก์ GitHub/Figma และใบเสร็จได้",
          },
        },
      },
      showcase: {
        eyebrow: "โปรไฟล์นักศึกษาที่ยืนยันตัวตนแล้ว",
        heading: "ทุกไอเดียมีหลักฐานที่ตรวจสอบได้จริง",
        subtitle:
          "ดูตัวตนนักศึกษา สิ่งที่ผ่านการตรวจสอบ และเส้นทางของเงินทุกบาทก่อนตัดสินใจสนับสนุนโปรเจกต์",
        disciplines: {
          "science-tech": "วิทยาศาสตร์ / เทคโนโลยี",
          "art-design": "ศิลปะ / การออกแบบ",
          "film-animation": "ภาพยนตร์ / แอนิเมชัน",
          "game-development": "การพัฒนาเกม",
        },
        verificationHeading: "การตรวจสอบยืนยันตัวตน",
        totalFunding: "ยอดสนับสนุนรวม",
        allProjects: "โปรเจกต์",
        totalLikes: "ถูกใจ",
        openForFunding: "เปิดรับการสนับสนุน",
        raisedOf: "จากเป้าหมาย",
        goalWord: "",
        milestonesHeading: "แผนงานและหลักฐาน (MILESTONES)",
        milestoneStatus: {
          done: "เสร็จสิ้น",
          "in-progress": "กำลังดำเนินการ",
          upcoming: "ขั้นตอนถัดไป",
        },
        customTier: "กำหนดเอง",
        customPlaceholder: "ระบุจำนวน (฿)",
        backWithPromptPay: "สนับสนุนผ่าน PromptPay QR",
        instantQrCaption: "สแกน QR ได้ทันที · บันทึกใบเสร็จลงประวัติธุรกรรมอัตโนมัติ",
        tabs: {
          "my-projects": "ผลงานของฉัน",
          "saved-wishlist": "รายการที่บันทึก",
          "transactions-log": "ประวัติธุรกรรม",
          settings: "ตั้งค่า",
        },
      },
      features: {
        eyebrow: "ออกแบบจากงานวิจัยผู้ใช้จริง",
        heading: "สร้างมาเพื่อนักศึกษาและผู้ร่วมสนับสนุนยุคใหม่",
        subtitle:
          "แก้ปัญหาหลักที่ค้นพบจากการสำรวจกลุ่มตัวอย่างนักศึกษา 102 คน",
        cards: {
          creators: {
            badgeText: "สำหรับนักศึกษา (ปี 1–4 และศิษย์เก่า ≤ 2 ปี)",
            title: "เปลี่ยนงานวิชาเรียน ให้เป็นพอร์ตโฟลิโอที่มีทุนต่อยอด",
            description:
              "ไม่ต้องกรอกเอกสารขอทุนซับซ้อน (Pain point 37.3%) และไม่ต้องกังวลเรื่องไอเดียถูกขโมย พร้อมควบคุมความเป็นส่วนตัวได้เต็มที่",
            bullets: [
              {
                title: "สร้างโปรเจกต์ง่ายใน 4 ขั้นตอน:",
                description:
                  "Wizard แนะนำทีละขั้น พร้อมกติกาชัดเจน (รูปภาพสูงสุด 10 รูป ≤ 5MB + แนบลิงก์ YouTube/Vimeo)",
              },
              {
                title: "ปกป้องความเป็นส่วนตัวและลิขสิทธิ์:",
                description:
                  "เลือกเปิด-ปิดช่องทางติดต่อส่วนตัว และติดลายน้ำแสดงความเป็นเจ้าของอัตโนมัติ",
              },
              {
                title: "ติดตามสถานะอนุมัติได้ตลอดเวลา:",
                description:
                  "ป้ายสถานะเรียลไทม์ (เปิดรับทุน, รอแอดมินตรวจสอบ หรือข้อเสนอแนะแก้ไข)",
              },
            ],
            ctaLabel: "เริ่มสร้างโปรเจกต์ของคุณ",
          },
          supporters: {
            badgeText: "สำหรับผู้สนับสนุน ศิษย์เก่า และเมนเทอร์",
            title: "สนับสนุนโปรเจกต์จริงอย่างโปร่งใส 100%",
            description:
              "ออกแบบเพื่อ Micro-Funders: ตรวจสอบซอร์สโค้ดและต้นแบบได้ในไม่กี่วินาที ร่วมสนับสนุนแบบ Bite-sized และติดตามทุกความคืบหน้า",
            bullets: [
              {
                title: "ลิงก์หลักฐานที่ตรวจสอบได้จริง:",
                description:
                  "ตรวจดู GitHub Repository, ต้นแบบ Figma และสถานะยืนยันจากแอดมินก่อนตัดสินใจสนับสนุน",
              },
              {
                title: "Micro-Funding เริ่มต้นหลักสิบ:",
                description:
                  "เลือกสนับสนุน 20, 50, 100 บาท หรือระบุจำนวนเองผ่าน PromptPay QR ได้ทันที",
              },
              {
                title: "ศูนย์ติดตามความคืบหน้าและติดต่อทีม:",
                description:
                  "ติดตามไทม์ไลน์ Milestone ดูใบเสร็จค่าใช้จ่าย และส่งข้อความถึงทีมนักศึกษาได้โดยตรง",
              },
            ],
            ctaLabel: "สำรวจโปรเจกต์ทั้งหมด",
          },
        },
      },
      footer: {
        tagline:
          "แพลตฟอร์มแสดงผลงานนักศึกษาและ Micro-Funding ที่ยืนยันตัวตน เชื่อมโยงนักศึกษา ศิษย์เก่า และผู้สนับสนุนเริ่มต้นเพียง 20 บาท",
        verifiedBadge: "ยืนยันตัวตนนักศึกษา & โปร่งใสทุก Milestone",
        platformTitle: "แพลตฟอร์ม",
        forCreatorsTitle: "สำหรับนักศึกษา",
        forSupportersTitle: "สำหรับผู้สนับสนุน",
        links: {
          liveImpact: "ผลลัพธ์แบบเรียลไทม์",
          talentShowcase: "คลังผลงานนักศึกษา",
          userResearch: "ฟีเจอร์จากงานวิจัย",
          exploreProjects: "สำรวจโปรเจกต์",
          createProject: "สร้างโปรเจกต์ของคุณ",
          studentVerification: "การยืนยันตัวตนนักศึกษา",
          privacyWatermarks: "ความเป็นส่วนตัวและลายน้ำ",
          microFunding: "สนับสนุนเริ่มต้น 20 บาท",
          supporterLogin: "เข้าสู่ระบบผู้สนับสนุน",
          milestoneTracking: "ติดตาม Milestone",
          privacyPolicy: "นโยบายความเป็นส่วนตัว",
          termsOfService: "ข้อกำหนดการใช้งาน",
          universityGuidelines: "แนวทางสำหรับมหาวิทยาลัย",
        },
        copyright: "SEEDS Platform สงวนลิขสิทธิ์ทั้งหมด",
      },
    },
  };
