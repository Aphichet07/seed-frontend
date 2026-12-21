# คู่มือโครงสร้าง Component — ระบบ Sign Up Flow ทั้งหมด (`/signup/*`)

อ้างอิงจาก Figma: **SignUp (`411:101`) → Verify OTP (`411:610`) → Profile Setup (`411:266`) → Interests (`411:417`, `411:535`)**

---

## โครงสร้างโฟลเดอร์ `src/components/user/auth/`

```text
src/components/user/auth/
├── shared/                     # Component ที่ใช้ร่วมกันทั้ง Sign In & Sign Up
│   ├── AuthVisualBanner.tsx    # แถบ Collage 2 คอลัมน์เลื่อนขึ้น-ลง + เครดิต @Pinterest
│   ├── AuthTopBar.tsx          # ปุ่ม ← Back + ปุ่มสลับภาษา EN/TH
│   ├── AuthModeTabs.tsx        # แท็บ Log In | Sign Up (New Account)
│   ├── AuthStepper.tsx         # แถบ 3 ขั้นตอน (1: Sign up/OTP → 2: Profile Setup → 3: Interests)
│   ├── GoogleAuthButton.tsx    # ปุ่มลัด Google (ฝั่งผู้ลงทุน/ผู้สนับสนุน)
│   ├── MicrosoftAuthButton.tsx # ปุ่มลัด Microsoft @kmutt.ac.th (ฝั่งนักศึกษา)
│   └── VerifiedEmailPill.tsx   # ป้าย "Verified: email" แสดงในหน้า Profile Setup & Interests
├── signin/                     # เฉพาะหน้า Sign In (/login)
│   ├── LoginForm.tsx
│   └── LoginPageClient.tsx
└── signup/                     # เฉพาะ Sign Up Flow ทั้ง 4 ขั้นตอน (/signup/*)
    ├── SignUpForm.tsx          # Step 1a: เลือก Role + SSO/Email/Password
    ├── SignUpPageClient.tsx
    ├── VerifyOtpForm.tsx       # Step 1b: กรอก OTP 6 หลัก + Ref Code + Resend OTP (นับถอยหลัง 30 วิ)
    ├── VerifyOtpPageClient.tsx
    ├── ProfileSetupForm.tsx    # Step 2: กรอกข้อมูลมหาวิทยาลัย / โปรไฟล์ (6 ช่อง + Role)
    ├── ProfileSetupPageClient.tsx
    ├── InterestsForm.tsx       # Step 3: การ์ดเลือก 4 หมวดความสนใจตามสี Category
    └── InterestsPageClient.tsx
```

---

## เส้นทาง (Routes) และลำดับการทำงาน

| ขั้นตอน | Route | Page File | Component หลัก | NestJS Endpoint ที่เชื่อม |
| :--- | :--- | :--- | :--- | :--- |
| **Step 1a** | `/signup` | `src/app/(user)/signup/page.tsx` | `SignUpForm` | Student → Microsoft SSO (`POST /auth/university-sso`) ข้ามไป Step 2 / Investor → Google (`POST /auth/google`) หรือ `POST /auth/register` |
| **Step 1b** | `/signup/verify-otp` | `src/app/(user)/signup/verify-otp/page.tsx` | `VerifyOtpForm` | เฉพาะ Investor ที่สมัครด้วยอีเมล (`POST /auth/verify-email`, `POST /auth/resend-verification`) |
| **Step 2** | `/signup/profile-setup` | `src/app/(user)/signup/profile-setup/page.tsx` | `ProfileSetupForm` | แยกฟอร์มตาม Role อัตโนมัติ (Student: มหาวิทยาลัย/คณะ/สาขา/ชั้นปี, Investor: ประเภทผู้สนับสนุน/องค์กร/ตำแหน่งงาน) → `PATCH /users/{id}` |
| **Step 3** | `/signup/interests` | `src/app/(user)/signup/interests/page.tsx` | `InterestsForm` | `PUT /users/me/interests` |

---

## ไฟล์ข้อมูลและบริการที่เกี่ยวข้อง

- **Auth & Onboarding DTOs:** `src/types/user/auth.ts`
- **Auth Service Layer:** `src/services/user/auth.service.ts`
- **Translations (EN/TH):** `src/i18n/user/auth.translations.ts`
- **Design System Category Colors:** `src/styles/design-tokens.ts` (`#0D9488`, `#EC4899`, `#EA580C`, `#7C3AED`)
