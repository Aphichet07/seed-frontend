# คู่มือโครงสร้าง Component — หน้า Login (`/login`)

อ้างอิงจาก Figma: **Sign In (`node 411:185`)** พร้อมแยกช่องทางล็อกอินตามประเภทผู้ใช้งาน (Student Microsoft SSO vs Investor/Supporter Email)  
ไฟล์หน้าหลัก (Route): `src/app/(user)/login/page.tsx`

---

## แผนผังตำแหน่งบนหน้าจอ

```text
┌───────────────────┬─────────────────────────────────────────────────────────┐
│                   │  [ ← Back ]                                  [ 🌐 EN ▾ ]│  ← AuthTopBar
│                   │                                                         │
│                   │  Log In    Sign Up (New Account)                        │  ← AuthModeTabs
│                   │  ────────────────────────────────────────────────────── │
│                   │                                                         │
│ AuthVisualBanner  │  Log In To Your SEEDs Account                           │  ┐
│ (แบนเนอร์ Collage │  [ Student (Microsoft)  |  Investor/Supporter (Email) ] │  │
│  เลื่อนขึ้น-ลง 2   │                                                         │  │
│  คอลัมน์ + เครดิต  │  • โหมด Student:  [ ⊞ Continue with Microsoft ]         │  │ ← MicrosoftAuthButton
│  @Pinterest)      │  • โหมด Investor: [ G Continue with Google    ]         │  │ ← GoogleAuthButton
│                   │  ────────── OR CONTINUE WITH EMAIL ──────────           │  │
│                   │  Email Address *  /  Password *  /  forgot password?    │  │ ← LoginForm
│                   │  [                    Log In →                        ] │  │
│                   │  By continuing, you agree to SEEDs Terms & Privacy.     │  ┘
└───────────────────┴─────────────────────────────────────────────────────────┘
```

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **LoginPage** | `src/app/(user)/login/page.tsx` | Entry point ของเส้นทาง `/login` (ตั้งค่า SEO Metadata) | เฉพาะหน้านี้ |
| **LoginPageClient** | `src/components/user/auth/signin/LoginPageClient.tsx` | ตัวคุม Layout ฝั่งซ้าย-ขวา และเก็บ State ภาษา EN/TH (ซิงก์กับ `localStorage`) | เฉพาะหน้านี้ |
| **AuthVisualBanner** | `src/components/user/auth/shared/AuthVisualBanner.tsx` | แถบภาพ Collage ผลงานนักศึกษาเลื่อนขึ้น-ลง 2 คอลัมน์ฝั่งซ้าย พร้อม Gradient ดำ→น้ำเงิน และเครดิต `@Pinterest` | ใช้ซ้ำได้ (Sign Up, OTP) |
| **AuthTopBar** | `src/components/user/auth/shared/AuthTopBar.tsx` | แถบบนสุด: ปุ่ม `← Back` กลับหน้าแรก (ซ้าย) + ปุ่มสลับภาษา `EN/TH` (ขวา) | ใช้ซ้ำได้ (Sign Up, OTP) |
| **AuthModeTabs** | `src/components/user/auth/shared/AuthModeTabs.tsx` | แท็บสลับระหว่าง `Log In` และ `Sign Up (New Account)` พร้อมเส้นใต้สีน้ำเงิน | ใช้ซ้ำได้ (Sign Up) |
| **MicrosoftAuthButton** | `src/components/user/auth/shared/MicrosoftAuthButton.tsx` | ปุ่มลัด Microsoft 365 SSO สำหรับฝั่งนักศึกษา (`@kmutt.ac.th`) | ใช้ซ้ำได้ (Sign Up) |
| **GoogleAuthButton** | `src/components/user/auth/shared/GoogleAuthButton.tsx` | ปุ่มลัด Google สำหรับฝั่งผู้ลงทุน / ผู้สนับสนุน | ใช้ซ้ำได้ (Sign Up) |
| **LoginForm** | `src/components/user/auth/signin/LoginForm.tsx` | ตัวเลือกช่องทางล็อกอิน (`Student`: Microsoft SSO `@kmutt.ac.th` เท่านั้น / `Investor & Supporter`: Google OAuth + ช่องกรอก Email & Password) | เฉพาะหน้านี้ |

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **Auth DTOs** | `src/types/user/auth.ts` | โครงสร้าง `LoginRequestDto`, `AuthResponseDto`, `AuthUserDto`, `ForgotPasswordRequestDto` |
| **Auth Service** | `src/services/user/auth.service.ts` | เชื่อมต่อ NestJS (`GET /api/v1/auth/microsoft` สำหรับนักศึกษา, `POST /api/v1/auth/login` และ `POST /api/v1/auth/forgot-password` สำหรับผู้ลงทุน) พร้อมโหมด Mock |
| **Translations** | `src/i18n/user/auth.translations.ts` | คำแปลข้อความทั้งหมดในหน้า Login (EN / TH) |
| **Assets** | `public/assets/auth/` | รูปภาพ Collage 4 รูป และไอคอนลูกศรย้อนกลับ / ลูกศรปุ่ม Login |
