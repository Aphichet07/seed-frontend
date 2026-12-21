import type { SupportedLocale } from "@/types/shared";

export interface AuthTranslations {
  back: string;
  tabs: {
    login: string;
    signup: string;
  };
  stepper: {
    step1: string;
    step2: string;
    step3: string;
  };
  signup: {
    title: string;
    subtitle: string;
    roleLabel: string;
    roles: {
      STUDENT_CREATOR: {
        label: string;
        shortHint: string;
        ssoButton: string;
        ssoOnlyTitle: string;
        ssoOnlyDescription: string;
        ssoOnlyHint: string;
        emailPlaceholder: string;
        mockSsoNotice: string;
      };
      SUPPORTER: {
        label: string;
        shortHint: string;
        ssoButton: string;
        emailPlaceholder: string;
        mockSsoNotice: string;
      };
    };
    orDivider: string;
    emailLabel: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    mockOtpSentPrefix: string;
    errors: {
      studentEmailDomain: string;
    };
  };
  verifyOtp: {
    title: string;
    subtitle: string;
    codeHeading: string;
    sentToPrefix: string;
    refCodeLabel: string;
    resendButton: string;
    resendCooldownPrefix: string;
    resentSuccess: string;
    submitButton: string;
    submittingButton: string;
    errorIncomplete: string;
  };
  profileSetup: {
    tabTitle: string;
    verifiedPrefix: string;
    title: string;
    subtitle: string;
    investorTitle: string;
    investorSubtitle: string;
    roleLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    investorFullNamePlaceholder: string;
    majorLabel: string;
    majorPlaceholder: string;
    facultyLabel: string;
    facultyPlaceholder: string;
    academicYearLabel: string;
    academicYearPlaceholder: string;
    universityLabel: string;
    universityPlaceholder: string;
    supporterTypeLabel: string;
    supporterTypePlaceholder: string;
    supporterTypes: {
      ANGEL_INVESTOR: string;
      ALUMNI: string;
      MENTOR: string;
      GENERAL_SUPPORTER: string;
    };
    organizationLabel: string;
    organizationPlaceholder: string;
    occupationLabel: string;
    occupationPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    errorRequiredFields: string;
  };
  interests: {
    tabTitle: string;
    title: string;
    subtitle: string;
    selectedCountPrefix: string;
    selectedBadge: string;
    previewHeading: string;
    previewHint: string;
    submitButton: string;
    submittingButton: string;
    errorSelectAtLeastOne: string;
    categories: {
      "science-tech": { title: string; description: string };
      "art-design": { title: string; description: string };
      "film-animation": { title: string; description: string };
      "game-development": { title: string; description: string };
    };
  };
  login: {
    title: string;
    subtitle: string;
    roleSelectorLabel: string;
    roles: {
      student: {
        label: string;
        badge: string;
        ssoTitle: string;
        ssoDescription: string;
        ssoHint: string;
        microsoftButton: string;
        mockMicrosoftNotice: string;
      };
      supporter: {
        label: string;
        badge: string;
        googleButton: string;
        orDivider: string;
        emailLabel: string;
        emailPlaceholder: string;
        mockGoogleNotice: string;
      };
    };
    passwordLabel: string;
    passwordPlaceholder: string;
    forgotPassword: string;
    submitButton: string;
    submittingButton: string;
    legalPrefix: string;
    termsOfService: string;
    legalAnd: string;
    privacyPolicy: string;
    errors: {
      emailRequired: string;
      emailInvalid: string;
      passwordRequired: string;
      passwordTooShort: string;
      genericFailed: string;
    };
    mockSuccessPrefix: string;
    forgotPasswordPrompt: string;
  };
}

export const AUTH_TRANSLATIONS: Record<SupportedLocale, AuthTranslations> = {
  EN: {
    back: "Back",
    tabs: {
      login: "Log In",
      signup: "Sign Up (New Account)",
    },
    stepper: {
      step1: "Sign up / Verify OTP",
      step2: "Profile Setup",
      step3: "Interests",
    },
    signup: {
      title: "Create Your SEEDs Account",
      subtitle:
        "Use your university Microsoft account (@kmutt.ac.th) or general email",
      roleLabel: "Select Account Role",
      roles: {
        STUDENT_CREATOR: {
          label: "Student Creator (Year 1-4 or Alumni ≤ 2Yrs)",
          shortHint: "Microsoft SSO only (@kmutt.ac.th)",
          ssoButton: "Continue with Microsoft (@kmutt.ac.th)",
          ssoOnlyTitle: "Sign Up via University Microsoft SSO",
          ssoOnlyDescription:
            "Student Creator accounts must sign up with Microsoft (@kmutt.ac.th). Your university identity is verified instantly — no separate password or OTP required.",
          ssoOnlyHint:
            "After signing in with Microsoft, you will go straight to Step 2: Profile Setup.",
          emailPlaceholder: "e.g. Mary.Sara@kmutt.ac.th",
          mockSsoNotice:
            "Mock Mode: Redirecting to Step 2 (Profile Setup) as verified @kmutt.ac.th student...",
        },
        SUPPORTER: {
          label: "General Public / Supporter (Alumni, Mentor & Backer)",
          shortHint: "Sign up with Google or any general email",
          ssoButton: "Continue with Google",
          emailPlaceholder: "e.g. alex@gmail.com",
          mockSsoNotice:
            "Mock Mode: Google OAuth will redirect to NestJS GET /api/v1/auth/google when connected.",
        },
      },
      orDivider: "OR CONTINUE WITH EMAIL",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      passwordPlaceholder: "e.g. Password1234",
      submitButton: "Verify Email",
      submittingButton: "Sending OTP...",
      mockOtpSentPrefix: "OTP sent (Mock Mode) to",
      errors: {
        studentEmailDomain:
          "Student Creator accounts should use a university email (e.g. @kmutt.ac.th).",
      },
    },
    verifyOtp: {
      title: "Verify Your Identity with a 6-Digit OTP",
      subtitle: "SEEDS sends a one-time security code to your institutional inbox.",
      codeHeading: "Enter Verification Code",
      sentToPrefix: "We sent a 6-digit OTP code to",
      refCodeLabel: "Ref Code",
      resendButton: "Resend OTP",
      resendCooldownPrefix: "Resend in",
      resentSuccess: "A new 6-digit OTP has been sent to your email.",
      submitButton: "Continue to Profile Setup",
      submittingButton: "Verifying OTP...",
      errorIncomplete: "Please enter all 6 digits of your OTP code.",
    },
    profileSetup: {
      tabTitle: "Profile Setup",
      verifiedPrefix: "Verified",
      title: "Complete Your University Profile",
      subtitle:
        "Required information to verify your creator identity on SEEDS",
      investorTitle: "Complete Your Supporter Profile",
      investorSubtitle:
        "Tell student creators a bit about yourself — optional fields can be skipped",
      roleLabel: "Role",
      fullNameLabel: "Full Name (First & Last Name)",
      fullNamePlaceholder: "e.g. Thanakorn Karndee",
      investorFullNamePlaceholder: "e.g. Somchai Prasert",
      majorLabel: "Major / Department",
      majorPlaceholder: "e.g. Computer Engineering",
      facultyLabel: "Faculty",
      facultyPlaceholder: "e.g. Engineering",
      academicYearLabel: "Academic Year (Years 1–4 or Alumni ≤ 2 Yrs)",
      academicYearPlaceholder: "e.g. Year 4",
      universityLabel: "University / Institution",
      universityPlaceholder: "e.g. King Mongkut's University Of Technology",
      supporterTypeLabel: "Supporter Type (Optional)",
      supporterTypePlaceholder: "— Select if applicable (Optional) —",
      supporterTypes: {
        ANGEL_INVESTOR: "Angel Investor / Startup Backer",
        ALUMNI: "University Alumni",
        MENTOR: "Industry Mentor / Advisor",
        GENERAL_SUPPORTER: "General Public / Micro-Supporter",
      },
      organizationLabel: "Organization / Company (Optional)",
      organizationPlaceholder: "e.g. TechVenture Thailand",
      occupationLabel: "Role / Occupation",
      occupationPlaceholder: "e.g. Product Manager / Founder",
      cityLabel: "City",
      cityPlaceholder: "e.g. Bangkok, Thailand",
      submitButton: "Continue to Interests",
      submittingButton: "Saving Profile...",
      errorRequiredFields: "Please fill in all required profile fields.",
    },
    interests: {
      tabTitle: "Interests",
      title: "Select Categories & Topics You Love",
      subtitle:
        "We will personalize your Explore feed so you can find relevant student projects within 3 clicks.",
      selectedCountPrefix: "Selected",
      selectedBadge: "Selected",
      previewHeading: "Sample Student Works",
      previewHint: "Click any category on the left to select & preview projects",
      submitButton: "Complete Setup & Go to Explore Projects",
      submittingButton: "Completing Setup...",
      errorSelectAtLeastOne: "Please select at least 1 category to continue.",
      categories: {
        "science-tech": {
          title: "Science & Technology",
          description:
            "AI, Software, IoT Hardware, Robotics & Engineering Research, etc.",
        },
        "art-design": {
          title: "Art & Design",
          description:
            "Fine Arts, Interactive Projection, Illustration & Product Design, etc.",
        },
        "film-animation": {
          title: "Film & Animation",
          description:
            "Student Short Films, Documentaries, 2D/3D Animation & Visual Storytelling, etc.",
        },
        "game-development": {
          title: "Game Development",
          description:
            "Indie PC/Mobile Games, VR/AR Experiences, Pixel RPGs & Board Games, etc.",
        },
      },
    },
    login: {
      title: "Log In To Your SEEDs Account",
      subtitle: "Select your account type to continue",
      roleSelectorLabel: "Choose login channel",
      roles: {
        student: {
          label: "Student",
          badge: "Microsoft SSO",
          ssoTitle: "University Microsoft SSO",
          ssoDescription:
            "Students sign in exclusively with their university Microsoft account (@kmutt.ac.th) for instant creator verification.",
          ssoHint:
            "No SEEDS password required — you will authenticate directly via Microsoft 365.",
          microsoftButton: "Continue with Microsoft (@kmutt.ac.th)",
          mockMicrosoftNotice:
            "Mock Mode: Microsoft SSO sends ID Token to POST /auth/university-sso when connected.",
        },
        supporter: {
          label: "General / Supporter",
          badge: "Email",
          googleButton: "Continue with Google",
          orDivider: "OR CONTINUE WITH EMAIL",
          emailLabel: "Email Address",
          emailPlaceholder: "e.g. alex@gmail.com",
          mockGoogleNotice:
            "Mock Mode: Google OAuth will redirect to NestJS GET /api/v1/auth/google when connected.",
        },
      },
      passwordLabel: "Password",
      passwordPlaceholder: "e.g. Password1234",
      forgotPassword: "forgot password?",
      submitButton: "Log In",
      submittingButton: "Logging in...",
      legalPrefix: "By continuing, you agree to SEEDs ",
      termsOfService: "Terms of Service",
      legalAnd: " and ",
      privacyPolicy: "Privacy Policy",
      errors: {
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address.",
        passwordRequired: "Please enter your password.",
        passwordTooShort: "Password must be at least 8 characters.",
        genericFailed: "Unable to log in. Please check your credentials.",
      },
      mockSuccessPrefix: "Logged in (Mock Mode) as",
      forgotPasswordPrompt:
        "Enter your email above first, then click forgot password to test reset.",
    },
  },
  TH: {
    back: "ย้อนกลับ",
    tabs: {
      login: "เข้าสู่ระบบ",
      signup: "สมัครสมาชิก (บัญชีใหม่)",
    },
    stepper: {
      step1: "สมัครสมาชิก / ยืนยัน OTP",
      step2: "ตั้งค่าโปรไฟล์",
      step3: "ความสนใจ",
    },
    signup: {
      title: "สร้างบัญชี SEEDs ของคุณ",
      subtitle:
        "ใช้บัญชี Microsoft มหาวิทยาลัย (@kmutt.ac.th) หรืออีเมลทั่วไป",
      roleLabel: "เลือกประเภทบัญชี",
      roles: {
        STUDENT_CREATOR: {
          label: "นักศึกษาผู้สร้างผลงาน (ปี 1–4 หรือศิษย์เก่า ≤ 2 ปี)",
          shortHint: "ใช้ Microsoft SSO (@kmutt.ac.th) เท่านั้น",
          ssoButton: "ดำเนินการต่อด้วย Microsoft (@kmutt.ac.th)",
          ssoOnlyTitle: "สมัครสมาชิกด้วย Microsoft SSO มหาวิทยาลัย",
          ssoOnlyDescription:
            "บัญชีนักศึกษาต้องสมัครผ่าน Microsoft (@kmutt.ac.th) เท่านั้น ระบบจะยืนยันสถานะนักศึกษาให้อัตโนมัติโดยไม่ต้องตั้งรหัสผ่านหรือกรอก OTP แยก",
          ssoOnlyHint:
            "หลังจากยืนยันด้วย Microsoft แล้ว ระบบจะพาไปยังขั้นตอนที่ 2 (ตั้งค่าโปรไฟล์) ทันที",
          emailPlaceholder: "เช่น Mary.Sara@kmutt.ac.th",
          mockSsoNotice:
            "โหมด Mock: กำลังพาไปขั้นตอนที่ 2 (ตั้งค่าโปรไฟล์) ในฐานะนักศึกษา @kmutt.ac.th...",
        },
        SUPPORTER: {
          label: "บุคคลทั่วไป / ผู้สนับสนุน (ศิษย์เก่า เมนเทอร์ หรือผู้สนใจ)",
          shortHint: "สมัครด้วย Google หรืออีเมลทั่วไปได้ทันที",
          ssoButton: "ดำเนินการต่อด้วย Google",
          emailPlaceholder: "เช่น somchai@gmail.com",
          mockSsoNotice:
            "โหมด Mock: ปุ่ม Google OAuth จะเชื่อมต่อกับ NestJS GET /api/v1/auth/google เมื่อเปิดใช้งาน Backend",
        },
      },
      orDivider: "หรือสมัครด้วยอีเมล",
      emailLabel: "อีเมล",
      passwordLabel: "รหัสผ่าน",
      passwordPlaceholder: "เช่น Password1234",
      submitButton: "ยืนยันอีเมล",
      submittingButton: "กำลังส่งรหัส OTP...",
      mockOtpSentPrefix: "ส่งรหัส OTP แล้ว (โหมด Mock) ไปยัง",
      errors: {
        studentEmailDomain:
          "บัญชีนักศึกษาควรใช้อีเมลมหาวิทยาลัย (เช่น @kmutt.ac.th)",
      },
    },
    verifyOtp: {
      title: "ยืนยันตัวตนด้วยรหัส OTP 6 หลัก",
      subtitle: "SEEDS ได้ส่งรหัสความปลอดภัยแบบใช้ครั้งเดียวไปยังอีเมลของคุณ",
      codeHeading: "กรอกรหัสยืนยันตัวตน",
      sentToPrefix: "เราส่งรหัส OTP 6 หลักไปยัง",
      refCodeLabel: "รหัสอ้างอิง (Ref Code)",
      resendButton: "ส่งรหัส OTP อีกครั้ง",
      resendCooldownPrefix: "ส่งใหม่ได้ใน",
      resentSuccess: "ส่งรหัส OTP ใหม่ไปยังอีเมลของคุณเรียบร้อยแล้ว",
      submitButton: "ไปต่อที่ตั้งค่าโปรไฟล์",
      submittingButton: "กำลังตรวจสอบรหัส OTP...",
      errorIncomplete: "กรุณากรอกรหัส OTP ให้ครบทั้ง 6 หลัก",
    },
    profileSetup: {
      tabTitle: "ตั้งค่าโปรไฟล์",
      verifiedPrefix: "ยืนยันแล้ว",
      title: "กรอกข้อมูลโปรไฟล์นักศึกษาให้ครบถ้วน",
      subtitle:
        "ข้อมูลจำเป็นสำหรับยืนยันตัวตนผู้สร้างผลงานนักศึกษาบนแพลตฟอร์ม SEEDS",
      investorTitle: "กรอกข้อมูลโปรไฟล์ผู้สนับสนุน",
      investorSubtitle:
        "ช่วยให้ทีมนักศึกษารู้จักคุณมากขึ้น (ช่องที่ไม่บังคับสามารถเว้นว่างได้)",
      roleLabel: "ประเภทบัญชี",
      fullNameLabel: "ชื่อ-นามสกุล",
      fullNamePlaceholder: "เช่น ธนกร การดี",
      investorFullNamePlaceholder: "เช่น สมชาย ประเสริฐ",
      majorLabel: "สาขาวิชา / ภาควิชา",
      majorPlaceholder: "เช่น วิศวกรรมคอมพิวเตอร์",
      facultyLabel: "คณะ",
      facultyPlaceholder: "เช่น คณะวิศวกรรมศาสตร์",
      academicYearLabel: "ชั้นปี (ปี 1–4 หรือศิษย์เก่า ≤ 2 ปี)",
      academicYearPlaceholder: "เช่น ปี 4",
      universityLabel: "มหาวิทยาลัย / สถาบัน",
      universityPlaceholder: "เช่น มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี",
      supporterTypeLabel: "ประเภทผู้สนับสนุน (ไม่บังคับ)",
      supporterTypePlaceholder: "— ไม่ระบุ / เลือกตามความเหมาะสม —",
      supporterTypes: {
        ANGEL_INVESTOR: "นักลงทุนอิสระ (Angel Investor)",
        ALUMNI: "ศิษย์เก่ามหาวิทยาลัย",
        MENTOR: "เมนเทอร์ / ที่ปรึกษาในอุตสาหกรรม",
        GENERAL_SUPPORTER: "บุคคลทั่วไป / ผู้สนับสนุนรายย่อย",
      },
      organizationLabel: "บริษัท / องค์กร (ไม่บังคับ)",
      organizationPlaceholder: "เช่น TechVenture Thailand",
      occupationLabel: "ตำแหน่งงาน / อาชีพ",
      occupationPlaceholder: "เช่น Product Manager / ผู้ก่อตั้งบริษัท",
      cityLabel: "จังหวัด / เมือง",
      cityPlaceholder: "เช่น กรุงเทพมหานคร",
      submitButton: "ไปต่อที่ความสนใจ",
      submittingButton: "กำลังบันทึกโปรไฟล์...",
      errorRequiredFields: "กรุณากรอกข้อมูลที่จำเป็นให้ครบทุกช่อง",
    },
    interests: {
      tabTitle: "ความสนใจ",
      title: "เลือกหมวดหมู่และหัวข้อที่คุณสนใจ",
      subtitle:
        "เราจะปรับแต่งหน้า Explore ให้คุณค้นพบโปรเจกต์นักศึกษาที่ตรงใจได้ภายใน 3 คลิก",
      selectedCountPrefix: "เลือกแล้ว",
      selectedBadge: "เลือกแล้ว",
      previewHeading: "ตัวอย่างผลงานนักศึกษา",
      previewHint: "คลิกหมวดหมู่ด้านซ้ายเพื่อเลือกและดูตัวอย่างผลงาน",
      submitButton: "เสร็จสิ้นการตั้งค่า & ไปสำรวจโปรเจกต์",
      submittingButton: "กำลังบันทึกข้อมูล...",
      errorSelectAtLeastOne: "กรุณาเลือกอย่างน้อย 1 หมวดหมู่เพื่อดำเนินการต่อ",
      categories: {
        "science-tech": {
          title: "วิทยาศาสตร์และเทคโนโลยี",
          description:
            "AI, ซอฟต์แวร์, ฮาร์ดแวร์ IoT, หุ่นยนต์ และงานวิจัยวิศวกรรม ฯลฯ",
        },
        "art-design": {
          title: "ศิลปะและการออกแบบ",
          description:
            "ทัศนศิลป์, Interactive Projection, ภาพประกอบ และออกแบบผลิตภัณฑ์ ฯลฯ",
        },
        "film-animation": {
          title: "ภาพยนตร์และแอนิเมชัน",
          description:
            "หนังสั้นนักศึกษา, สารคดี, แอนิเมชัน 2D/3D และการเล่าเรื่องด้วยภาพ ฯลฯ",
        },
        "game-development": {
          title: "การพัฒนาเกม",
          description:
            "เกมอินดี้ PC/มือถือ, ประสบการณ์ VR/AR, Pixel RPG และบอร์ดเกม ฯลฯ",
        },
      },
    },
    login: {
      title: "เข้าสู่ระบบบัญชี SEEDs ของคุณ",
      subtitle: "เลือกประเภทผู้ใช้งานเพื่อเข้าสู่ระบบในช่องทางที่รองรับ",
      roleSelectorLabel: "เลือกช่องทางเข้าสู่ระบบ",
      roles: {
        student: {
          label: "นักศึกษา",
          badge: "Microsoft SSO",
          ssoTitle: "เข้าสู่ระบบด้วย Microsoft มหาวิทยาลัย",
          ssoDescription:
            "นักศึกษาเข้าสู่ระบบผ่านบัญชี Microsoft ของมหาวิทยาลัย (@kmutt.ac.th) เท่านั้น เพื่อยืนยันตัวตนผู้สร้างผลงานอัตโนมัติ",
          ssoHint:
            "ไม่ต้องใช้รหัสผ่านของ SEEDS ระบบจะยืนยันตัวตนผ่าน Microsoft 365 โดยตรง",
          microsoftButton: "ดำเนินการต่อด้วย Microsoft (@kmutt.ac.th)",
          mockMicrosoftNotice:
            "โหมด Mock: ปุ่ม Microsoft SSO จะส่ง ID Token ไปยัง POST /auth/university-sso เมื่อเชื่อมต่อ Backend",
        },
        supporter: {
          label: "บุคคลทั่วไป / ผู้สนับสนุน",
          badge: "อีเมลทั่วไป",
          googleButton: "ดำเนินการต่อด้วย Google",
          orDivider: "หรือเข้าสู่ระบบด้วยอีเมล",
          emailLabel: "อีเมล",
          emailPlaceholder: "เช่น somchai@gmail.com",
          mockGoogleNotice:
            "โหมด Mock: ปุ่ม Google OAuth จะเชื่อมต่อกับ NestJS GET /api/v1/auth/google เมื่อเปิดใช้งาน Backend",
        },
      },
      passwordLabel: "รหัสผ่าน",
      passwordPlaceholder: "เช่น Password1234",
      forgotPassword: "ลืมรหัสผ่าน?",
      submitButton: "เข้าสู่ระบบ",
      submittingButton: "กำลังเข้าสู่ระบบ...",
      legalPrefix: "การดำเนินการต่อถือว่าคุณยอมรับ ",
      termsOfService: "ข้อกำหนดการใช้งาน",
      legalAnd: " และ ",
      privacyPolicy: "นโยบายความเป็นส่วนตัวของ SEEDs",
      errors: {
        emailRequired: "กรุณากรอกอีเมลของคุณ",
        emailInvalid: "รูปแบบอีเมลไม่ถูกต้อง",
        passwordRequired: "กรุณากรอกรหัสผ่าน",
        passwordTooShort: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
        genericFailed: "ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบข้อมูลอีกครั้ง",
      },
      mockSuccessPrefix: "เข้าสู่ระบบสำเร็จ (โหมด Mock) ในชื่อ",
      forgotPasswordPrompt:
        "กรุณากรอกอีเมลด้านบนก่อน แล้วกดลืมรหัสผ่านเพื่อทดสอบส่งลิงก์รีเซ็ต",
    },
  },
};
