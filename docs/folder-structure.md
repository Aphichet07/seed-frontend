# โครงสร้างโฟลเดอร์ SEEDS Frontend (User FE + Admin FE)

โปรเจกต์นี้เป็น **Frontend Repository (Next.js App Router)** แยกจาก Backend Repo (NestJS) และแบ่งโซนการทำงานสำหรับทีม Frontend 2 คนอย่างชัดเจนเพื่อลด Git Merge Conflict:

```text
seed-frontend/
├── public/
│   └── assets/
│       ├── landing/                # รูปและไอคอนหน้า Landing
│       ├── auth/                   # รูปและไอคอนหน้า Login / Sign Up
│       └── admin/                  # (เพื่อนฝั่ง Admin ใส่รูปฝั่ง Admin ที่นี่)
├── docs/
│   ├── folder-structure.md         # คู่มือโครงสร้างโฟลเดอร์นี้
│   └── components/
│       ├── user/                   # คู่มือ Component ฝั่ง User (landing-page.md, login-page.md)
│       └── admin/                  # คู่มือ Component ฝั่ง Admin
└── src/
    ├── app/
    │   ├── layout.tsx              # Root Layout (ฟอนต์ Google Sans + LINE Seed Sans TH)
    │   ├── globals.css             # Tailwind v4 + Design System CSS variables + Animations
    │   ├── (user)/                 # 🔵 โซน User Routes (Route Group: URL ไม่มีคำว่า /user)
    │   │   ├── page.tsx            #   -> /
    │   │   ├── login/page.tsx      #   -> /login
    │   │   ├── explore/page.tsx    #   -> /explore
    │   │   ├── progress/page.tsx   #   -> /progress
    │   │   └── profile/page.tsx    #   -> /profile
    │   └── (admin)/                # 🟠 โซน Admin Routes (มี Layout แยกของตัวเอง)
    │       ├── layout.tsx          #   -> Admin Layout (Sidebar / Topbar / Guard)
    │       └── admin/page.tsx      #   -> /admin
    ├── components/
    │   ├── shared/                 # 🟢 ใช้ร่วมกันทั้ง User & Admin (RevealOnScroll, AnimatedCounter)
    │   ├── user/                   # 🔵 Component ฝั่ง User (landing/, auth/, explore/, profile/, ...)
    │   │   └── app-shell/          #   AppNavbar ที่ใช้ร่วมกันใน Explore / Progress / Profile
    │   └── admin/                  # 🟠 Component ฝั่ง Admin (AdminPlaceholderShell, ...)
    ├── services/
    │   ├── user/                   # 🔵 API Service ฝั่ง User (landing.service.ts, auth.service.ts)
    │   └── admin/                  # 🟠 API Service ฝั่ง Admin (admin.service.ts)
    ├── types/
    │   ├── shared.ts               # 🟢 Shared Types (SupportedLocale, UserRole, NestApiResponse)
    │   ├── user/                   # 🔵 DTOs ฝั่ง User
    │   └── admin/                  # 🟠 DTOs ฝั่ง Admin
    ├── mocks/
    │   ├── user/                   # 🔵 Mock Data ฝั่ง User
    │   └── admin/                  # 🟠 Mock Data ฝั่ง Admin
    ├── i18n/
    │   ├── user/                   # 🔵 คำแปล EN/TH ฝั่ง User
    │   └── admin/                  # 🟠 คำแปล EN/TH ฝั่ง Admin
    ├── lib/
    │   └── api-client.ts           # 🟢 Shared HTTP Client สำหรับยิงไป Backend Repo (NestJS)
    └── styles/
        └── design-tokens.ts        # 🟢 สีและฟอนต์จาก Figma Design System
```

## กติกาการทำงานร่วมกัน (ลด Conflict)
1. **ฝั่ง User FE** แก้ไขเฉพาะไฟล์ใน `app/(user)/`, `components/user/`, `services/user/`, `types/user/`, `mocks/user/`, `i18n/user/`
2. **ฝั่ง Admin FE** แก้ไขเฉพาะไฟล์ใน `app/(admin)/`, `components/admin/`, `services/admin/`, `types/admin/`, `mocks/admin/`, `i18n/admin/`
3. **โซน Shared** (`styles/design-tokens.ts`, `lib/api-client.ts`, `types/shared.ts`, `components/shared/`) ใช้ร่วมกันทั้งสองฝั่ง — หากต้องเพิ่มโค้ดส่วนกลางให้คุยกันก่อนแก้ครับ
