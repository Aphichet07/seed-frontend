# คู่มือโครงสร้าง Component — ฝั่ง Admin (`/admin`)

พื้นที่นี้แยกไว้เฉพาะสำหรับทีม Frontend ฝั่ง **Admin** เพื่อลด Git Merge Conflict กับฝั่ง User  
ไฟล์ Layout หลัก (Route): `src/app/(admin)/layout.tsx`

---

## หน้าทั้งหมด (ต้อง login ก่อน)

| Path | หน้า | ไฟล์ Route | คู่มือ |
| :--- | :--- | :--- | :--- |
| `/admin` | Overview | `src/app/(admin)/admin/page.tsx` | [dashboard-page.md](dashboard-page.md) |
| `/admin/log` | Moderation Log | `src/app/(admin)/admin/log/page.tsx` | [logs-page.md](logs-page.md) |
| `/admin/project-approvals` | Project Approvals | `src/app/(admin)/admin/project-approvals/page.tsx` | [project-approvals-page.md](project-approvals-page.md) |
| `/admin/funding-requests` | Funding Requests | `src/app/(admin)/admin/funding-requests/page.tsx` | [funding-requests-page.md](funding-requests-page.md) |

Path ทั้งหมดอยู่ที่ `ADMIN_ROUTES` ใน `src/components/admin/shell/admin-nav.config.ts` ทุกหน้าเรียก `await connection()` จึง render ใหม่ทุก request (ไม่แช่ข้อมูลไว้ตอน build) และ `loading.tsx` แสดง Skeleton ระหว่างโหลด

---

## แผนผังตำแหน่งบนหน้าจอ (ทุกหน้าใช้กรอบเดียวกัน)

```text
┌ [ AdminSidebar 224px ] ┬ [ เนื้อหาของแต่ละหน้า (สูงสุด 1200px) ] ─────────────┐
│ 1. โลโก้ SEEDS + Admin  │ [ AdminPageHeader ]  ← ชื่อหน้า + ปุ่ม EN/TH (ไม่มีคำอธิบาย) │
│ 2. OPERATIONS           │                                                    │
│    Overview, Log        │  ...เนื้อหาของหน้า (ดูคู่มือแต่ละหน้า)...              │
│ 3. APPROVAL QUEUES      │                                                    │
│    Project Approvals,   │                                                    │
│    Funding Requests     │                                                    │
│ 4. [ Log out ]          │                                                    │
│ 5. [ การ์ดแอดมิน ]       │                                                    │
└─ (ปุ่มเปิด/ปิด ◐ ที่ขอบขวา) ┴────────────────────────────────────────────────────┘
มือถือ (ต่ำกว่า lg): แถบบนมีโลโก้ + ปุ่ม ☰ เปิด Sidebar เป็น Drawer
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| Sidebar | กว้าง `224px` (ปิดแล้วเหลือแถบไอคอน `72px`), Drawer มือถือกว้าง `224px` |
| โลโก้ | `46×30px` (ขนาดเดียวกับ Navbar ฝั่ง User) |
| หัวข้อกลุ่มเมนู (OPERATIONS / APPROVAL QUEUES) | ตัวอักษร `9px` ตัวพิมพ์ใหญ่ สีจาง |
| ปุ่มเปิด/ปิด Sidebar | ปุ่มกลม `36px` ยื่นออกจากขอบขวาครึ่งปุ่ม ตรงเส้นใต้โลโก้ |
| การ์ดแอดมิน | Avatar `32px` อยู่ล่างสุด ปุ่ม Log out อยู่เหนือการ์ด |
| เนื้อหา | สูงสุด `1200px` อยู่กลางจอ, ขอบ `40px` (Tablet `24px`, มือถือ `16px`) |
| ชื่อหน้า (h1) | `32px` (มือถือ `26px`) |

---

## Component ของกรอบหน้า (`src/components/admin/shell/`)

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ประเภท |
| :--- | :--- | :--- | :--- |
| **AdminLayout** | `src/app/(admin)/layout.tsx` | อ่าน admin, ภาษา และสถานะ Sidebar ที่ server แล้วครอบ `AdminLocaleProvider` → `AdminAuthGuard` → `AdminShell` + ตั้ง favicon `/assets/admin/favicon-seeds.svg` | Server |
| **AdminShell** | `shell/AdminShell.tsx` | กรอบ Sidebar + พื้นที่เนื้อหา, วางปุ่มเปิด/ปิด | Server |
| **AdminShellFrame** | `shell/AdminShellFrame.tsx` | ใส่ `data-sidebar="expanded/collapsed"` ให้ส่วนอื่นเปลี่ยนรูปแบบด้วย class `lg:group-data-[sidebar=collapsed]/shell:*` | Client |
| **AdminSidebar** | `shell/AdminSidebar.tsx` | โลโก้ (`/assets/admin/logo-seeds.svg`) + ป้าย Admin, เมนู, ปุ่ม Log out และการ์ดแอดมิน | Server |
| **AdminSidebarToggle** | `shell/AdminSidebarToggle.tsx` | ปุ่มเปิด/ปิด Sidebar บันทึกลง cookie `seeds_admin_sidebar` | Client |
| **AdminNavLinks** | `shell/AdminNavLinks.tsx` | เมนูแบ่งกลุ่ม ไฮไลต์เมนูตาม path ปัจจุบัน (ตอนปิด Sidebar ชื่อเมนูขึ้นเป็น tooltip) | Client |
| **AdminMobileNav** | `shell/AdminMobileNav.tsx` | แถบบน + Drawer บนมือถือ | Client |
| **AdminLogoutButton** | `shell/AdminLogoutButton.tsx` | ปุ่มขอบแดง hover เป็นพื้นแดง กดแล้วไป `/login` (ยังไม่ได้ลบ token จริง) | Server |
| **AdminAuthGuard** | `shell/AdminAuthGuard.tsx` | ไม่มี token → ไป `/login?next=<path>` ข้ามการตรวจเมื่อ `NEXT_PUBLIC_USE_MOCK_DATA=true` | Client |
| **AdminLocaleProvider** | `shell/AdminLocaleProvider.tsx` | เปลี่ยนภาษาแล้ว `router.refresh()` ให้ server render ใหม่ (state ฝั่ง client ยังอยู่) | Client |
| **AdminLocaleSwitch** | `shell/AdminLocaleSwitch.tsx` | ปุ่ม EN/TH ใช้ `LanguageSwitcher` จาก `components/user/shared` | Client |
| **AdminIcons** | `shell/AdminIcons.tsx` | ไอคอนเส้นทั้งหมดของฝั่ง Admin (`<AdminIcon name="…" />`) | Server |
| **admin-nav.config** | `shell/admin-nav.config.ts` | `ADMIN_ROUTES` และ `ADMIN_NAV_SECTIONS` (กลุ่มเมนู) — แก้เมนูที่ไฟล์นี้ที่เดียว | Config |

---

## ของกลางที่ใช้หลายหน้า (`src/components/admin/shared/`)

| Component | ไฟล์ | หน้าที่ | ใช้ในหน้า |
| :--- | :--- | :--- | :--- |
| **AdminPageHeader** | `ui/AdminPageHeader.tsx` | ชื่อหน้า + ปุ่มภาษา (ไม่มีคำอธิบาย ไม่มี animation) | ทุกหน้า |
| **AdminActivityRow** | `ui/AdminActivityRow.tsx` | แถวบันทึก 1 รายการ + `ADMIN_ACTIVITY_TABLE_COLUMNS` (คอลัมน์ วันที่ / เวลา ตรงกันทุกแถวด้วย CSS subgrid) | Overview, Log |
| **AdminFilterChips** | `ui/AdminFilterChips.tsx` | ปุ่มกรองเลือกได้ทีละอัน (คัดลอกแบบจากปุ่มหมวดหน้า Landing) ตัวที่เลือกเป็นพื้นสี จุดสีหดหาย + `ADMIN_FILTER_ALL` | Approvals, Funding, Log |
| **AdminDialog** | `ui/AdminDialog.tsx` | Popup ผ่าน portal เบลอฉากหลัง ปุ่ม × hover เป็นแดง (ไม่ลอยขึ้น) ปิดด้วย × / Escape / คลิกด้านนอก | Approvals, Funding |
| **AdminImageLightbox** | `ui/AdminImageLightbox.tsx` | ดูภาพเต็มจอ | Approvals, Funding |
| **AdminSelectableRow** | `ui/AdminSelectableRow.tsx` | แถวที่กดเลือกได้ (พื้นฟ้าอ่อน + แถบซ้าย เต็มขอบ) | Approvals, Funding |
| **AdminScrollFadeArea** | `ui/AdminScrollFadeArea.tsx` | กล่องเลื่อนซ่อน scrollbar ขอบบน/ล่างจาง | Overview |
| **AdminCheckbox** | `ui/AdminCheckbox.tsx` | Checkbox ของฝั่ง Admin | Funding, Reject dialog |
| **AdminMasterDetail** | `review/AdminMasterDetail.tsx` | กรอบ "รายการ \| ช่องรีวิว" + ตัวกรอง + เลือกแถว + เปิดด้วย `?id=` (`initialSelectedId`) + `AdminBackButton`, `AdminOpenReviewButton` | Approvals, Funding |
| **AdminQueueOverview** | `review/AdminQueueOverview.tsx` | ช่องรีวิวตอนยังไม่เลือกคำขอ: ตัวเลขคิว, What to check, ปุ่ม Review oldest request | Approvals, Funding |
| **AdminReviewProvider** | `review/AdminReviewProvider.tsx` | เก็บผลการตัดสิน (state ฝั่ง client) และเปิด Reject dialog | Approvals, Funding |
| **AdminDecisionFooter** | `review/AdminDecisionFooter.tsx` | ปุ่ม Reject / Approve ท้ายช่องรีวิว | Approvals |
| **AdminReviewActions** | `review/AdminReviewActions.tsx` | `RejectButton`, `PublishButton` (ข้อความ Approve, รองรับ `locked`), `DecisionStatus` | Approvals, Funding |
| **AdminRejectDialog** | `review/AdminRejectDialog.tsx` | Reject & Comments: เลือกเหตุผลได้หลายข้อ + ข้อเสนอแนะไม่เกิน 500 ตัวอักษร | Approvals, Funding |
| **MediaInspector** | `review/MediaInspector.tsx` | แท็บ Banner / Video / Gallery (เลื่อนเข้าตามทิศแท็บที่กด) + Gallery carousel | Approvals, Funding |
| **EvidenceLinks** | `review/EvidenceLinks.tsx` | ลิงก์หลักฐาน 3 ช่องจาก `project_links` | Approvals, Funding |
| **ApprovalRequestRow** | `review/ApprovalRequestRow.tsx` | เนื้อหาแถวในคิว (ชื่อ, ผู้สร้าง, มหาวิทยาลัย, หมวด, เวลา) | Approvals, Funding |
| **category-filter** | `review/category-filter.ts` | `categoryFilterOptions()` สร้างตัวเลือก All + หมวดทั้งหมด | Approvals, Funding |
| **use-enter-animation** | `hooks/use-enter-animation.ts` | เล่น animation ตอน key เปลี่ยน (เริ่มใน layout effect จึงไม่กระพริบ) ใช้ใน AdminMasterDetail, AdminDialog, AdminImageLightbox | Approvals, Funding |
| **use-scroll-fade** | `hooks/use-scroll-fade.ts` | คำนวณขอบจางของกล่องเลื่อน (ใช้ใน AdminScrollFadeArea, AdminDialog) | Overview, Approvals, Funding |
| **use-stagger-enter** | `hooks/use-stagger-enter.ts` | แถวค่อยๆ ปรากฏทีละแถวเมื่อเปลี่ยนตัวกรอง | Approvals, Funding, Log |
| **admin-category** | `utils/admin-category.ts` | `getAdminCategoryColor()` (สีจาก design tokens) และ `getAdminCategoryName()` (TH/EN, เขียน "&" เป็น "/") | หลายหน้า |
| **admin-format** | `utils/admin-format.ts` | จัดรูปแบบเงิน (สตางค์ → บาท), วันที่, เวลา (Asia/Bangkok) และ `fillTemplate()` | ทุกหน้า |

เพิ่มไฟล์ใหม่: ใช้หน้าเดียว → ไว้ในโฟลเดอร์หน้านั้น, ใช้ตั้งแต่ 2 หน้าขึ้นไป → ไว้ใน `shared/` ตามประเภท แต่ละหน้ามี `index.ts` เป็นทางเข้า (`page.tsx` import จาก `@/components/admin/<หน้า>`) การย้ายไฟล์ใน `components/` ไม่กระทบ URL

---

## Server / Client

- Render ที่ server เป็นหลัก: เลือกภาษาและจัดรูปแบบวันที่/เงินเสร็จที่ server browser จึงไม่ต้องโหลดคำแปลทั้ง 2 ภาษา
- `"use client"` เฉพาะส่วนที่โต้ตอบจริง (คอลัมน์ "ประเภท" ในตารางด้านบน และ `CategoryRadarChart`, `ModerationLogList`, `FundingDecisionPanel`)
- เนื้อหาที่ server render แล้วส่งเข้า client island ผ่าน props เช่น `AdminMasterDetail.items[].detail`, `ModerationLogList.entries[].row`
- ไฟล์ที่มี `"use client"` ให้ export แค่ component และ type ค่าคงที่ที่ server ใช้ต้องอยู่ไฟล์ที่ไม่มี `"use client"` (เช่น `ADMIN_FILTER_ALL`)

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **Design Tokens** | `src/styles/design-tokens.ts` | สีและตัวอักษรทั้งหมด (ฝั่ง Admin ใช้จากไฟล์นี้เท่านั้น) |
| **DTOs** | `src/types/admin/dashboard.ts`, `project-approvals.ts`, `funding-requests.ts` | โครงข้อมูลตาม `database_schema.pdf` |
| **Mock Data** | `src/mocks/admin/*.mock.ts` | ข้อมูลจำลองของทุกหน้า เวลาอ้างอิง `MOCK_ADMIN_GENERATED_AT` = 22 ธ.ค. 2026 14:30 (กรุงเทพ) ใช้เฉพาะฝั่ง Admin |
| **Services** | `src/services/admin/admin-*.service.ts` | ดึงข้อมูลแต่ละหน้า ตอนนี้คืน Mock — **Backend ยังไม่มี Endpoint ฝั่ง Admin** |
| **Locale** | `src/services/admin/admin-locale.ts`, `admin-locale.server.ts` | ภาษาเก็บใน localStorage `seeds_locale` (key เดียวกับฝั่ง User) + cookie `seeds_admin_locale` (`Path=/admin`) ให้ server อ่านด้วย `getAdminLocale()` |
| **Sidebar** | `src/services/admin/admin-sidebar.ts`, `admin-sidebar.server.ts` | cookie `seeds_admin_sidebar` ให้ server render ความกว้าง Sidebar ถูกตั้งแต่แรก |
| **Session** | `src/services/admin/admin-session.ts` | อ่าน token `seeds_access_token` และสร้างลิงก์ `/login?next=` |
| **Translations** | `src/i18n/admin/admin-shell`, `admin-dashboard`, `admin-logs`, `admin-project-approvals`, `admin-funding-requests` | ข้อความ EN / TH ของแต่ละส่วน |
| **ของเพื่อนในทีม** | `src/services/admin/admin.service.ts`, `src/types/admin/admin.ts` | Template เริ่มต้น (`GET /admin/projects/pending`) ยังไม่มีหน้าไหนใช้ — เก็บไว้ ไม่ได้ลบ |

ของที่ใช้ร่วมกับฝั่ง User: `@/lib/api-client`, `@/types/shared`, `@/components/shared` (เช่น `AnimatedCounter`, `Skeleton`)

---

## สิ่งที่ยังต้องทำต่อ

- [ ] Endpoint ฝั่ง Admin ใน Backend (คิวรอตรวจ, อนุมัติ/ปฏิเสธ, audit log) แล้วเปลี่ยน Service จาก Mock
- [ ] ปุ่ม Log out ให้ลบ token จริง (`authService.logout()`)
- [ ] ป้องกันฝั่ง Backend ด้วย `users.is_admin` (`AdminAuthGuard` เป็นแค่ด่านฝั่ง UI)
- [ ] อัปเดต Skeleton ใน `src/app/(admin)/loading.tsx` ให้ตรงกับ layout ปัจจุบัน (ยังมีบรรทัดคำอธิบายและคอลัมน์ radar แบบเดิม)
