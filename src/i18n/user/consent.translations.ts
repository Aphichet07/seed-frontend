import type { SupportedLocale } from "@/types/shared";

export interface PdpaPolicySection {
  id: string;
  number: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface ConsentTranslations {
  badge: string;
  versionLabel: string;
  effectiveDate: string;
  title: string;
  subtitle: string;
  sections: PdpaPolicySection[];
  checkboxes: {
    privacyPolicy: string;
    termsOfService: string;
    marketingOptional: string;
    optionalTag: string;
  };
  actions: {
    decline: string;
    accept: string;
    accepting: string;
  };
  errors: {
    mustAcceptRequired: string;
    genericFailed: string;
  };
}

export const CONSENT_TRANSLATIONS: Record<SupportedLocale, ConsentTranslations> =
  {
    EN: {
      badge: "PDPA Compliance · First-Time Setup",
      versionLabel: "Policy v1.0.0",
      effectiveDate: "Dec 2026",
      title: "Privacy Policy & Consent",
      subtitle:
        "Please review and accept how SEEDS collects and protects your personal data under Thailand's PDPA (B.E. 2562).",
      sections: [
        {
          id: "data-collected",
          number: "01",
          title: "Information We Collect",
          summary:
            "Only essential data needed for university verification, portfolios, and micro-funding.",
          bullets: [
            "University SSO details (@kmutt.ac.th, name, faculty, major) and public profile info.",
            "Uploaded project media, sprint plans, progress updates, and PromptPay support logs.",
          ],
        },
        {
          id: "data-purpose",
          number: "02",
          title: "How We Use Your Data",
          summary:
            "Strictly to run SEEDS—never sold to third-party advertisers.",
          bullets: [
            "Verify student creators and showcase approved portfolios to supporters.",
            "Audit micro-funding transparency and prevent spam or impersonation.",
          ],
        },
        {
          id: "data-sharing",
          number: "03",
          title: "Visibility & Security",
          summary:
            "Protected with HTTPS/TLS encryption and role-based access control.",
          bullets: [
            "Public: Display name, faculty, bio, skills, and approved projects only.",
            "Private: Student ID, auth tokens, and unapproved drafts are never shown publicly.",
          ],
        },
        {
          id: "pdpa-rights",
          number: "04",
          title: "Your PDPA Rights (B.E. 2562)",
          summary: "You stay in full control of your personal data.",
          bullets: [
            "Access, edit (in Profile Settings), or request a copy of your data anytime.",
            "Withdraw optional consent or request account deletion without penalty.",
          ],
        },
        {
          id: "retention-contact",
          number: "05",
          title: "Retention & Contact",
          summary:
            "Kept only while your account is active or as required by law.",
          bullets: [
            "Acceptance timestamp and policy version are logged securely for PDPA compliance.",
            "Contact our Data Protection Officer at privacy@seeds.kmutt.ac.th.",
          ],
        },
      ],
      checkboxes: {
        privacyPolicy:
          "I have read and accept the SEEDS Privacy Policy (PDPA B.E. 2562).",
        termsOfService:
          "I agree to the SEEDS Platform Terms of Service and community guidelines.",
        marketingOptional:
          "Receive optional email updates about backed projects and showcases.",
        optionalTag: "(Optional)",
      },
      actions: {
        decline: "Decline & Return",
        accept: "Accept & Continue",
        accepting: "Recording consent...",
      },
      errors: {
        mustAcceptRequired:
          "Please accept both the Privacy Policy (PDPA) and Terms of Service to continue.",
        genericFailed:
          "Could not record your consent right now. Please try again.",
      },
    },
    TH: {
      badge: "คุ้มครองข้อมูลส่วนบุคคล (PDPA) · ใช้งานครั้งแรก",
      versionLabel: "เวอร์ชัน 1.0.0",
      effectiveDate: "ธ.ค. 2569",
      title: "นโยบายความเป็นส่วนตัวและข้อตกลงการใช้งาน",
      subtitle:
        "กรุณาอ่านและยอมรับนโยบายการดูแลข้อมูลส่วนบุคคลของ SEEDS ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA พ.ศ. 2562)",
      sections: [
        {
          id: "data-collected",
          number: "01",
          title: "ข้อมูลที่เราเก็บรวบรวม",
          summary:
            "เก็บเฉพาะข้อมูลที่จำเป็นต่อการยืนยันตัวตน แสดงผลงาน และระดมทุนขนาดย่อม",
          bullets: [
            "ข้อมูล SSO มหาวิทยาลัย (@kmutt.ac.th, ชื่อ, คณะ, สาขา) และข้อมูลโปรไฟล์สาธารณะ",
            "รูปผลงาน แผน Sprint อัปเดตความคืบหน้า และประวัติการสนับสนุนผ่าน PromptPay",
          ],
        },
        {
          id: "data-purpose",
          number: "02",
          title: "วัตถุประสงค์การใช้ข้อมูล",
          summary: "ใช้เพื่อให้บริการ SEEDS เท่านั้น และไม่ขายข้อมูลให้บุคคลภายนอก",
          bullets: [
            "ยืนยันสถานะนักศึกษาและแสดงพอร์ตโฟลิโอให้ผู้สนับสนุนติดตาม",
            "ตรวจสอบความถูกต้องของผลงานและป้องกันการแอบอ้าง",
          ],
        },
        {
          id: "data-sharing",
          number: "03",
          title: "การเปิดเผยข้อมูลและความปลอดภัย",
          summary: "เข้ารหัสรับส่งข้อมูล (HTTPS/TLS) และจำกัดสิทธิ์การเข้าถึง",
          bullets: [
            "แสดงสาธารณะเฉพาะชื่อที่แสดง คณะ ประวัติย่อ ทักษะ และผลงานที่อนุมัติแล้ว",
            "รหัสนักศึกษาและข้อมูลยืนยันตัวตนส่วนตัวจะไม่แสดงต่อบุคคลทั่วไป",
          ],
        },
        {
          id: "pdpa-rights",
          number: "04",
          title: "สิทธิของคุณตาม พ.ร.บ. PDPA พ.ศ. 2562",
          summary: "คุณมีสิทธิควบคุมข้อมูลส่วนบุคคลของตนเองได้ตลอดเวลา",
          bullets: [
            "เข้าถึง ขอสำเนา หรือแก้ไขข้อมูลได้ทันทีในหน้า Settings",
            "ถอนความยินยอมเสริม หรือขอลบบัญชีและข้อมูลได้ทุกเมื่อ",
          ],
        },
        {
          id: "retention-contact",
          number: "05",
          title: "ระยะเวลาจัดเก็บและการติดต่อ",
          summary: "เก็บรักษาเฉพาะช่วงที่บัญชีเปิดใช้งานหรือตามที่กฎหมายกำหนด",
          bullets: [
            "ระบบจะบันทึกวันเวลาที่ยอมรับและเวอร์ชันนโยบายตามมาตรฐาน PDPA",
            "ติดต่อเจ้าหน้าที่คุ้มครองข้อมูลได้ที่ privacy@seeds.kmutt.ac.th",
          ],
        },
      ],
      checkboxes: {
        privacyPolicy:
          "ข้าพเจ้าได้อ่านและยอมรับ นโยบายความเป็นส่วนตัว (PDPA พ.ศ. 2562) ของ SEEDS",
        termsOfService:
          "ข้าพเจ้ายอมรับ ข้อตกลงและเงื่อนไขการใช้งานแพลตฟอร์ม SEEDS",
        marketingOptional:
          "ยินยอมรับอีเมลแจ้งเตือนข่าวสารโปรเจกต์ที่สนับสนุนและกิจกรรมของแพลตฟอร์ม",
        optionalTag: "(ไม่บังคับ)",
      },
      actions: {
        decline: "ไม่ยอมรับและออก",
        accept: "ยอมรับและเข้าสู่ระบบ",
        accepting: "กำลังบันทึกเวลาที่ยอมรับ...",
      },
      errors: {
        mustAcceptRequired:
          "กรุณาติ๊กยอมรับทั้งนโยบายความเป็นส่วนตัว (PDPA) และข้อตกลงการใช้งานก่อนดำเนินการต่อ",
        genericFailed: "ไม่สามารถบันทึกการยอมรับนโยบายได้ในขณะนี้ กรุณาลองใหม่",
      },
    },
  };
