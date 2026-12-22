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
  tocHeading: string;
  highlightsTitle: string;
  highlights: string[];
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
  receipt: {
    title: string;
    subtitle: string;
    acceptedAtLabel: string;
    versionLabel: string;
    continueButton: string;
    resetMockButton: string;
  };
}

export const CONSENT_TRANSLATIONS: Record<SupportedLocale, ConsentTranslations> =
  {
    EN: {
      badge: "PDPA Compliance · First-Time Setup",
      versionLabel: "Policy v1.0.0",
      effectiveDate: "Effective Dec 2026",
      title: "Privacy Policy & Platform Consent",
      subtitle:
        "Before entering SEEDS for the first time, please review how we collect, use, and protect your personal data under Thailand's Personal Data Protection Act (PDPA B.E. 2562).",
      tocHeading: "Policy Sections",
      highlightsTitle: "Key Privacy Commitments",
      highlights: [
        "Your university Student ID and private credentials are never displayed publicly.",
        "Uploaded project media and progress updates remain your intellectual property.",
        "We record the exact date and time of your consent for PDPA audit transparency.",
        "You can withdraw optional consent or request data deletion at any time.",
      ],
      sections: [
        {
          id: "data-collected",
          number: "01",
          title: "Information We Collect",
          summary:
            "SEEDS collects only the information necessary to verify university creators, showcase projects, and process transparent micro-funding.",
          bullets: [
            "Account & University SSO Data: Full name, university email (@kmutt.ac.th), faculty, major, and graduation year synced via Microsoft Entra ID.",
            "Public Profile & Portfolio Content: Display name, bio, skills, project descriptions, images, prototype links, sprint plans, and progress updates you choose to publish.",
            "Support & Activity Logs: Micro-funding records (PromptPay references), likes, comments, and consent timestamps.",
          ],
        },
        {
          id: "data-purpose",
          number: "02",
          title: "How We Use Your Data",
          summary:
            "Your personal data is strictly used to operate and improve the SEEDS platform—never sold to third-party advertisers.",
          bullets: [
            "Verify student creator eligibility and display verified university affiliation badges.",
            "Present student portfolios, sprint milestones, and photo-backed progress feeds to supporters and mentors.",
            "Prevent fraud, unauthorized impersonation, and policy violations during admin review.",
          ],
        },
        {
          id: "data-sharing",
          number: "03",
          title: "Data Visibility & Security",
          summary:
            "We apply role-based access control and encryption in transit (HTTPS/TLS) to protect your account.",
          bullets: [
            "Publicly Visible: Only your display name, faculty, major, bio, skills, and approved projects are shown to other users.",
            "Strictly Private: Your Student ID, authentication tokens, and unapproved drafts are hidden from public pages.",
            "Payment Safety: Micro-funding transactions are verified via authorized payment gateways without storing full bank credentials.",
          ],
        },
        {
          id: "pdpa-rights",
          number: "04",
          title: "Your Rights Under PDPA (B.E. 2562)",
          summary:
            "Under Thailand's PDPA, you maintain full control over your personal data at all times.",
          bullets: [
            "Right to Access & Portability: Request a copy of your stored personal data and consent history.",
            "Right to Rectification: Update your display name, bio, avatar, and public links anytime in Profile Settings.",
            "Right to Erasure & Withdrawal: Request account deletion or withdraw non-essential consent without penalty.",
          ],
        },
        {
          id: "retention-contact",
          number: "05",
          title: "Data Retention & Contact",
          summary:
            "We retain your personal data only for as long as your SEEDS account remains active or as required by applicable law.",
          bullets: [
            "Consent records (policy version and acceptance timestamp) are retained securely for compliance auditing.",
            "For privacy inquiries or PDPA requests, contact our Data Protection Officer at privacy@seeds.kmutt.ac.th.",
          ],
        },
      ],
      checkboxes: {
        privacyPolicy:
          "I have read and accept the SEEDS Privacy Policy (PDPA B.E. 2562).",
        termsOfService:
          "I agree to the SEEDS Platform Terms of Service and community guidelines.",
        marketingOptional:
          "I would like to receive optional email updates about backed projects and campus showcases.",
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
      receipt: {
        title: "PDPA Consent Recorded",
        subtitle:
          "You have already accepted the current SEEDS Privacy Policy and Terms of Service.",
        acceptedAtLabel: "Accepted on",
        versionLabel: "Policy Version",
        continueButton: "Continue to SEEDS",
        resetMockButton: "Reset mock consent (for testing)",
      },
    },
    TH: {
      badge: "คุ้มครองข้อมูลส่วนบุคคล (PDPA) · ใช้งานครั้งแรก",
      versionLabel: "นโยบายเวอร์ชัน 1.0.0",
      effectiveDate: "มีผลตั้งแต่ ธ.ค. 2569",
      title: "นโยบายความเป็นส่วนตัวและข้อตกลงการใช้งาน",
      subtitle:
        "ก่อนเข้าใช้งาน SEEDS เป็นครั้งแรก กรุณาอ่านและยอมรับนโยบายการเก็บรวบรวม ใช้ และคุ้มครองข้อมูลส่วนบุคคลของคุณตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA พ.ศ. 2562)",
      tocHeading: "หัวข้อนโยบาย",
      highlightsTitle: "หลักการคุ้มครองข้อมูลของเรา",
      highlights: [
        "รหัสนักศึกษาและข้อมูลยืนยันตัวตนส่วนตัวจะไม่ถูกเปิดเผยบนหน้าสาธารณะ",
        "ผลงาน รูปภาพ และอัปเดตความคืบหน้าที่คุณอัปโหลดยังคงเป็นลิขสิทธิ์ของคุณ",
        "ระบบจะบันทึกวันและเวลาที่ยอมรับนโยบายอย่างชัดเจนตามมาตรฐาน PDPA",
        "คุณสามารถแก้ไขข้อมูล ถอนความยินยอมเสริม หรือขอลบข้อมูลได้ตลอดเวลา",
      ],
      sections: [
        {
          id: "data-collected",
          number: "01",
          title: "ข้อมูลส่วนบุคคลที่เราเก็บรวบรวม",
          summary:
            "SEEDS เก็บเฉพาะข้อมูลที่จำเป็นต่อการยืนยันตัวตนนักศึกษา การแสดงผลงาน และการระดมทุนขนาดย่อมอย่างโปร่งใส",
          bullets: [
            "ข้อมูลบัญชีและ SSO มหาวิทยาลัย: ชื่อ-นามสกุล อีเมลสถาบัน (@kmutt.ac.th) คณะ สาขา และปีที่คาดว่าจะจบจาก Microsoft Entra ID",
            "ข้อมูลโปรไฟล์และผลงาน: ชื่อที่แสดง ประวัติย่อ ทักษะ รูปภาพผลงาน ลิงก์ต้นแบบ แผน Sprint และโพสต์ความคืบหน้า",
            "ประวัติการใช้งานและการสนับสนุน: บันทึกการสนับสนุนผ่าน PromptPay การกดถูกใจ ความคิดเห็น และวันเวลาที่ยอมรับนโยบาย",
          ],
        },
        {
          id: "data-purpose",
          number: "02",
          title: "วัตถุประสงค์ในการใช้ข้อมูล",
          summary:
            "ข้อมูลของคุณจะถูกใช้เพื่อให้บริการแพลตฟอร์ม SEEDS เท่านั้น และจะไม่ถูกขายให้บุคคลภายนอกเพื่อการโฆษณา",
          bullets: [
            "ยืนยันสถานะนักศึกษาและแสดงเครื่องหมายยืนยันตัวตนจากมหาวิทยาลัย",
            "แสดงพอร์ตโฟลิโอ แผนงาน Sprint และอัปเดตความคืบหน้าให้ผู้สนับสนุนและเมนเทอร์ติดตาม",
            "ตรวจสอบความถูกต้องของผลงานและป้องกันการแอบอ้างหรือการใช้งานที่ผิดเงื่อนไข",
          ],
        },
        {
          id: "data-sharing",
          number: "03",
          title: "การเปิดเผยข้อมูลและความปลอดภัย",
          summary:
            "เราใช้การเข้ารหัสข้อมูลระหว่างรับส่ง (HTTPS/TLS) และการจำกัดสิทธิ์เข้าถึงเพื่อความปลอดภัยของบัญชีคุณ",
          bullets: [
            "ข้อมูลที่แสดงสาธารณะ: เฉพาะชื่อที่แสดง คณะ สาขา ประวัติย่อ ทักษะ และผลงานที่ผ่านการอนุมัติแล้ว",
            "ข้อมูลที่เก็บเป็นความลับ: รหัสนักศึกษา โทเคนการเข้าสู่ระบบ และข้อมูลส่วนตัวจะไม่แสดงต่อบุคคลทั่วไป",
            "ความปลอดภัยด้านการเงิน: การตรวจสอบยอดสนับสนุนดำเนินการผ่านผู้ให้บริการที่ได้มาตรฐานโดยไม่เก็บรหัสผ่านธนาคาร",
          ],
        },
        {
          id: "pdpa-rights",
          number: "04",
          title: "สิทธิของเจ้าของข้อมูลตาม พ.ร.บ. PDPA พ.ศ. 2562",
          summary:
            "ภายใต้กฎหมาย PDPA คุณมีสิทธิเต็มที่ในการควบคุมข้อมูลส่วนบุคคลของคุณ",
          bullets: [
            "สิทธิในการเข้าถึงและขอรับสำเนาข้อมูล: สามารถขอตรวจสอบข้อมูลและประวัติการให้ความยินยอมได้",
            "สิทธิในการแก้ไขข้อมูล: สามารถอัปเดตชื่อที่แสดง ประวัติ รูปโปรไฟล์ และลิงก์ได้ทันทีในหน้า Settings",
            "สิทธิในการลบข้อมูลและถอนความยินยอม: สามารถขอลบบัญชีหรือถอนความยินยอมข่าวสารเสริมได้ทุกเมื่อ",
          ],
        },
        {
          id: "retention-contact",
          number: "05",
          title: "ระยะเวลาการจัดเก็บและการติดต่อ",
          summary:
            "เราจะเก็บรักษาข้อมูลของคุณตลอดระยะเวลาที่บัญชีเปิดใช้งาน หรือเท่าที่กฎหมายกำหนด",
          bullets: [
            "บันทึกการยอมรับนโยบาย (เวอร์ชันนโยบาย พร้อมวันและเวลาที่ยอมรับ) จะถูกจัดเก็บเพื่อการตรวจสอบตามกฎหมาย",
            "หากมีคำถามหรือต้องการใช้สิทธิตาม PDPA ติดต่อเจ้าหน้าที่คุ้มครองข้อมูลได้ที่ privacy@seeds.kmutt.ac.th",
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
      receipt: {
        title: "บันทึกการยอมรับนโยบาย PDPA แล้ว",
        subtitle:
          "คุณได้ยอมรับนโยบายความเป็นส่วนตัวและข้อตกลงการใช้งานเวอร์ชันล่าสุดเรียบร้อยแล้ว",
        acceptedAtLabel: "วันเวลาที่ยอมรับ",
        versionLabel: "เวอร์ชันนโยบาย",
        continueButton: "เข้าสู่หน้า Explore",
        resetMockButton: "รีเซ็ตสถานะเพื่อทดสอบหน้ายินยอมใหม่ (Mock)",
      },
    },
  };
