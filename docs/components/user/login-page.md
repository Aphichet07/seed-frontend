# คู่มือโครงสร้าง Component — หน้า Login (`/login`)

อ้างอิงจาก Figma: **Sign In (`node 411:185`)**  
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
│ (แบนเนอร์รูปผลงาน  │  Use your university Google account...                  │  │
│  นักศึกษาฝั่งซ้าย   │  [ G  Continue with Google (University .ac.th/.edu) ]   │  │ ← GoogleAuthButton
│  ซ่อนบนมือถือ)     │  ────────── OR CONTINUE WITH EMAIL ──────────           │  │
│                   │  Email Address *                                        │  │ ← LoginForm
│                   │  [ e.g. Mary.Sara@kmutt.ac.th                         ] │  │
│                   │  Password *                                             │  │
│                   │  [ e.g. Password1234                              👁  ] │  │
│                   │                                        forgot password? │  │
│                   │                                                         │  │
│                   │  [                      Log In →                      ] │  │
│                   │  By continuing, you agree to SEEDs Terms & Privacy.     │  ┘
└───────────────────┴─────────────────────────────────────────────────────────┘
```

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **LoginPage** | `src/app/(user)/login/page.tsx` | Entry point ของเส้นทาง `/login` (ตั้งค่า SEO Metadata) | เฉพาะหน้านี้ |
| **LoginPageClient** | `src/components/user/auth/LoginPageClient.tsx` | ตัวคุม Layout ฝั่งซ้าย-ขวา และเก็บ State ภาษา EN/TH (ซิงก์กับ `localStorage`) | เฉพาะหน้านี้ |
| **AuthVisualBanner** | `src/components/user/auth/AuthVisualBanner.tsx` | แถบภาพ Collage ผลงานนักศึกษาฝั่งซ้าย พร้อม Gradient ดำ→น้ำเงิน (แสดงบนจอ Desktop `lg+`) | ใช้ซ้ำได้ (Sign Up, OTP) |
| **AuthTopBar** | `src/components/user/auth/AuthTopBar.tsx` | แถบบนสุด: ปุ่ม `← Back` กลับหน้าแรก (ซ้าย) + ปุ่มสลับภาษา `EN/TH` (ขวา) | ใช้ซ้ำได้ (Sign Up, OTP) |
| **AuthModeTabs** | `src/components/user/auth/AuthModeTabs.tsx` | แท็บสลับระหว่าง `Log In` และ `Sign Up (New Account)` พร้อมเส้นใต้สีน้ำเงิน | ใช้ซ้ำได้ (Sign Up) |
| **GoogleAuthButton** | `src/components/user/auth/GoogleAuthButton.tsx` | ปุ่มเข้าสู่ระบบด้วย Google สำหรับอีเมลมหาวิทยาลัย `.ac.th / .edu` หรือทั่วไป | ใช้ซ้ำได้ (Sign Up) |
| **LoginForm** | `src/components/user/auth/LoginForm.tsx` | ฟอร์ม Email & Password (มีปุ่มดู/ซ่อนรหัสผ่าน, Validation, Forgot Password, ปุ่ม `Log In →` และลิงก์ Terms/Privacy) | เฉพาะหน้านี้ |

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ NestJS Backend

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **Auth DTOs** | `src/types/user/auth.ts` | โครงสร้าง `LoginRequestDto`, `AuthResponseDto`, `AuthUserDto`, `ForgotPasswordRequestDto` |
| **Auth Service** | `src/services/user/auth.service.ts` | เชื่อมต่อ NestJS (`POST /api/v1/auth/login`, `GET /api/v1/auth/google`, `POST /api/v1/auth/forgot-password`) พร้อมโหมด Mock |
| **Translations** | `src/i18n/user/auth.translations.ts` | คำแปลข้อความทั้งหมดในหน้า Login (EN / TH) |
| **Assets** | `public/assets/auth/` | รูปภาพ Collage 4 รูป และไอคอน Google / ลูกศรย้อนกลับ / ลูกศรปุ่ม Login |
