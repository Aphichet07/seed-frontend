# คู่มือโครงสร้าง Component — หน้า Explore (`/explore`)

อ้างอิงจาก: **ภาพ Mockup หน้า Explore** (ยังไม่มีเลข node ใน Figma)  
ไฟล์หน้าหลัก (Route): `src/app/(user)/explore/page.tsx`

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ AppNavbar ]          ← Capsule กระจกใส Sticky: โลโก้ (กดไปหน้า /) + แท็บ Explore [Active] / Progress / Profile + ปุ่ม EN/TH ขวาสุด
2. [ ExploreHeroBanner ]  ← กรอบดำ + ช่องรูป Collage เลื่อนวนไปทางซ้าย + แผงกระจกกลาง (ป้าย Verified, พาดหัว, คำบรรยาย)
3. [ ProjectSearchBar ]   ← ช่องค้นหา + ปุ่ม Search (โครง — ยังไม่มี Logic)
4. [ ProjectFilterBar ]   ← ปุ่ม Sort By / Category / Funding Range / Funding Status (โครง — ยังไม่มี Dropdown)
5. [ ProjectGrid ]        ← "Found 10 Project list" + Grid การ์ด 2 คอลัมน์ (มือถือ 1 คอลัมน์)
   └─ [ ProjectCard ]     ← การ์ดโปรเจกต์ (โครง) Hover แล้วเด้งขึ้น 6px เหมือนการ์ดหน้า Landing
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| ความกว้างเนื้อหา | สูงสุด `1320px` อยู่กลางจอ, ขอบซ้าย-ขวา `60px` (Tablet `32px`, มือถือ `20px`) |
| AppNavbar | Capsule สูง `50px`, แท็บ `140×42px`, ปุ่มภาษา `96×43px`, ห่างขอบบน `40px` (ตอนเลื่อนติดบน `16px`) |
| Hero Banner | สูง `310px`, โค้ง `28px`, คอลัมน์ Collage กว้าง `210px` ห่างกัน `10px`, วน 1 รอบ `40s` |
| Search | สูง `52px`, ปุ่ม Search กว้าง `220px`, ห่างจาก Banner `24px` |
| Filter | ปุ่ม `175×40px` ห่างกัน `10px`, ห่างจาก Search `16px` |
| Project Grid | ห่างจาก Filter `48px`, ช่องว่างระหว่างการ์ด `32px` |

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **ExplorePage** | `src/app/(user)/explore/page.tsx` | Server Component ดึงข้อมูลผ่าน `exploreService` | เฉพาะหน้านี้ |
| **ExploreLoading** | `src/app/(user)/explore/loading.tsx` | Skeleton ทรงตรงกับหน้า Explore ระหว่างโหลด | เฉพาะหน้านี้ |
| **ExplorePageClient** | `src/components/user/explore/ExplorePageClient.tsx` | ตัวรวมทุก Section และเก็บ State ภาษา EN/TH (ซิงก์ `localStorage`) | เฉพาะหน้านี้ |
| **AppNavbar** | `src/components/user/app-shell/AppNavbar.tsx` | Navbar Sticky กระจกใส รับ `activeRoute`, `locale`, `onLocaleChange`, `labels` | ใช้ซ้ำได้ (Explore, Progress, Profile) |
| **app-nav.config** | `src/components/user/app-shell/app-nav.config.ts` | รายการแท็บ และ **สีของแท็บ Active / Inactive** — แก้สีที่ไฟล์นี้ที่เดียว | ใช้ร่วมกับ AppNavbar |
| **LanguageSwitcher** | `src/components/user/shared/LanguageSwitcher.tsx` | ปุ่ม EN/TH + Dropdown (แยกออกมาจาก AuthTopBar) | ใช้ซ้ำได้ (AuthTopBar, AppNavbar) |
| **ExploreHeroBanner** | `src/components/user/explore/ExploreHeroBanner.tsx` | Banner ดำ + Collage เลื่อนวน (`.animate-collage-marquee` ใน `globals.css`) | เฉพาะหน้านี้ |
| **ProjectSearchBar** | `src/components/user/explore/ProjectSearchBar.tsx` | ช่องค้นหาโปรเจกต์ | เฉพาะหน้านี้ |
| **ProjectFilterBar** | `src/components/user/explore/ProjectFilterBar.tsx` | ปุ่ม Filter 4 อัน | เฉพาะหน้านี้ |
| **ProjectGrid** | `src/components/user/explore/ProjectGrid.tsx` | หัวข้อจำนวนผลลัพธ์ + Grid การ์ด | เฉพาะหน้านี้ |
| **ProjectCard** | `src/components/user/explore/ProjectCard.tsx` | การ์ดโปรเจกต์ (สีหมวดจาก `getCategoryColor()`) | ใช้ซ้ำได้ (Saved / Wishlist) |

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/user/explore.ts` | `ExplorePageDataDto`, `ProjectSummaryDto`, `ExploreHeroCollageColumnDto` |
| **Mock Data** | `src/mocks/user/explore.mock.ts` | โปรเจกต์ 10 อัน (ครบ 4 หมวด, สถานะ Funded / Open / Closed) + Collage 8 คอลัมน์ (`imageUrl: null` รอใส่รูปจริง) |
| **Service** | `src/services/user/explore.service.ts` | `GET /projects/explore` (หรือใช้ Mock เมื่อ `NEXT_PUBLIC_USE_MOCK_DATA=true`) — **Backend ยังไม่มี Endpoint นี้** |
| **Translations** | `src/i18n/user/explore.translations.ts` | ข้อความทั้งหมดในหน้า Explore (EN / TH) |

---

## สิ่งที่ยังต้องทำต่อ

- [ ] ใส่รูปจริงใน Collage (แก้ `imageUrl` ใน Mock)
- [ ] Logic ค้นหา + Dropdown ของ Filter
- [ ] ออกแบบ ProjectCard ตัวจริง (รูป, ป้ายสถานะ, Progress Bar, Likes / Comments)
- [ ] ลิงก์การ์ดไปหน้ารายละเอียดโปรเจกต์ `/projects/[slug]`
- [ ] Endpoint `GET /projects/explore` ฝั่ง Backend
