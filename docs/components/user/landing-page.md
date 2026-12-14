# คู่มือโครงสร้าง Component — หน้า Landing Page (`/`)

อ้างอิงจาก Figma: **Landing-page (`node 309:2`)** และ **Design system (`node 16:49`)**  
ไฟล์หน้าหลัก (Route): `src/app/(user)/page.tsx`

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ LandingNavbar ]         ← แถบเมนู Sticky กระจกใสสไตล์ iPhone + ปุ่ม EN/TH + เมนูมือถือ
2. [ HeroSection ]           ← พาดหัวหลัก, ข้อความดึงดูดนักลงทุน, ปุ่ม CTA, การ์ด HeroPreviewCard และปุ่ม Scroll down
3. [ ImpactMetricsSection ]  ← แถบตัวเลขสถิติ 4 ช่องแบบนับเลขอัตโนมัติ (AnimatedCounter)
4. [ TalentShowcaseSection ] ← ส่วน "Every seed comes with proof." ปุ่มเลือก 4 สายวิชา + การ์ด 2 ฝั่ง (Creator Verification ซ้าย / Funding & Milestones ขวา)
5. [ FeaturesSection ]       ← ส่วนพื้นหลังสีดำ "Designed from User Research" + การ์ด 2 ฝั่ง (Creator / Supporter)
6. [ LandingFooter ]         ← Footer ด้านล่างสุดพร้อมลิงก์หมวดต่างๆ
```

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ |
| :--- | :--- | :--- |
| **HomePage** | `src/app/(user)/page.tsx` | Server Component ดึงข้อมูลเริ่มต้นผ่าน `landingService` |
| **LandingPageClient** | `src/components/user/landing/LandingPageClient.tsx` | ตัวรวมทุก Section และคุม State ภาษา EN/TH |
| **LandingNavbar** | `src/components/user/landing/LandingNavbar.tsx` | Navbar แบบ Sticky กระจกโปร่งใส (`glass-navbar`), โลโก้ SEEDS, ลิงก์ Anchor, Sign up / Log in, ปุ่มภาษา EN/TH และ Hamburger Menu บนมือถือ |
| **HeroSection** | `src/components/user/landing/HeroSection.tsx` | ส่วนบนสุดของหน้า: Verified badge, พาดหัว, ข้อความดึงดูดนักลงทุน, ปุ่ม CTA และปุ่ม `Scroll down` |
| **HeroPreviewCard** | `src/components/user/landing/HeroPreviewCard.tsx` | การ์ดตัวอย่างแดชบอร์ดเอียงฝั่งขวาของ Hero พร้อมป้ายลอย (Floating Trust Pills) และกราฟเรดาร์ |
| **ImpactMetricsSection** | `src/components/user/landing/ImpactMetricsSection.tsx` | แถบตัวเลขสถิติความน่าเชื่อถือสำหรับ Supporter (`20 THB`, `128+`, `฿485K+`, `100%`) |
| **TalentShowcaseSection** | `src/components/user/landing/TalentShowcaseSection.tsx` | ส่วน "Every seed comes with proof." มีแถบปุ่มเลือก 4 สายวิชาที่ใช้สี Category จาก Design System |
| **PortfolioPreviewCard** | `src/components/user/landing/PortfolioPreviewCard.tsx` | โครงสร้าง 2 การ์ดแบบ Proof-First: การ์ดซ้ายแสดงโปรไฟล์นักศึกษา + รายการ Verification + สถิติ 3 ช่อง / การ์ดขวาแสดงยอดระดมทุน + Progress Bar แบ่งตาม Milestone + Timeline (Done/In progress/Upcoming) + ปุ่มเลือกจำนวน (`฿20/฿50/฿100/Custom`) และปุ่ม `Back with PromptPay QR` |
| **ActiveProjectTierCard** | `src/components/user/landing/ActiveProjectTierCard.tsx` | การ์ดโปรเจกต์ขนาดย่อ (พร้อมใช้ซ้ำในหน้า Explore / Profile) |
| **FeaturesSection** | `src/components/user/landing/FeaturesSection.tsx` | ส่วนพื้นหลังสีดำแสดงจุดเด่น 2 ฝั่ง (For Student Creators และ For Supporters, Alumni & Mentors) |
| **LandingFooter** | `src/components/user/landing/LandingFooter.tsx` | ส่วนท้ายหน้าเว็บพร้อมลิงก์นำทางและลิขสิทธิ์ |
| **RevealOnScroll** | `src/components/shared/RevealOnScroll.tsx` | Wrapper Animation ค่อยๆ เลื่อนขึ้นเมื่อผู้ใช้เลื่อนหน้าจอมาถึง (Shared) |
| **AnimatedCounter** | `src/components/shared/AnimatedCounter.tsx` | ตัวเลขวิ่งนับขึ้นอัตโนมัติในแถบสถิติ (Shared) |

---

## ไฟล์ข้อมูล, สี และบริการเชื่อมต่อ NestJS

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **Design Tokens** | `src/styles/design-tokens.ts` | กำหนดสี Primary, Secondary, Action, Status และ Category จาก Figma |
| **DTOs** | `src/types/user/landing.ts` | โครงสร้างข้อมูลให้ตรงกับ NestJS (`LandingPageDataDto`, `ShowcasePortfolioDto`, `ImpactMetricDto`) |
| **Mock Data** | `src/mocks/user/landing.mock.ts` | ข้อมูลจำลองและรูปโปรไฟล์ของทั้ง 4 สายวิชา |
| **Service** | `src/services/user/landing.service.ts` | ดึงข้อมูลจาก `GET /api/v1/landing` (หรือใช้ Mock เมื่อ `NEXT_PUBLIC_USE_MOCK_DATA=true`) |
| **Translations** | `src/i18n/user/landing.translations.ts` | คำแปลข้อความทั้งหมดในหน้า Landing Page (EN / TH) |
