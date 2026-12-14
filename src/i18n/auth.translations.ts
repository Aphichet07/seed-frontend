import type { SupportedLocale } from "@/types/landing";

export interface AuthTranslations {
  back: string;
  tabs: {
    login: string;
    signup: string;
  };
  login: {
    title: string;
    subtitle: string;
    googleButton: string;
    orDivider: string;
    emailLabel: string;
    emailPlaceholder: string;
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
    mockGoogleNotice: string;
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
    login: {
      title: "Log In To Your SEEDs Account",
      subtitle:
        "Use your university Google account (.ac.th / .edu) or general email",
      googleButton: "Continue with Google (University .ac.th / .edu)",
      orDivider: "OR CONTINUE WITH EMAIL",
      emailLabel: "Email Address",
      emailPlaceholder: "e.g. Mary.Sara@kmutt.ac.th",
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
        passwordTooShort: "Password must be at least 6 characters.",
        genericFailed: "Unable to log in. Please check your credentials.",
      },
      mockSuccessPrefix: "Logged in (Mock Mode) as",
      mockGoogleNotice:
        "Mock Mode: Google OAuth will redirect to NestJS GET /api/v1/auth/google when connected.",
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
    login: {
      title: "เข้าสู่ระบบบัญชี SEEDs ของคุณ",
      subtitle:
        "ใช้อีเมล Google ของมหาวิทยาลัย (.ac.th / .edu) หรืออีเมลทั่วไป",
      googleButton: "ดำเนินการต่อด้วย Google (มหาวิทยาลัย .ac.th / .edu)",
      orDivider: "หรือเข้าสู่ระบบด้วยอีเมล",
      emailLabel: "อีเมล",
      emailPlaceholder: "เช่น Mary.Sara@kmutt.ac.th",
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
        passwordTooShort: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",
        genericFailed: "ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบข้อมูลอีกครั้ง",
      },
      mockSuccessPrefix: "เข้าสู่ระบบสำเร็จ (โหมด Mock) ในชื่อ",
      mockGoogleNotice:
        "โหมด Mock: ปุ่ม Google OAuth จะเชื่อมต่อกับ NestJS GET /api/v1/auth/google เมื่อเปิดใช้งาน Backend",
      forgotPasswordPrompt:
        "กรุณากรอกอีเมลด้านบนก่อน แล้วกดลืมรหัสผ่านเพื่อทดสอบส่งลิงก์รีเซ็ต",
    },
  },
};
