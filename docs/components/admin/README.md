# คู่มือโครงสร้าง Component — ฝั่ง Admin (`/admin`)

พื้นที่นี้แยกไว้เฉพาะสำหรับทีม Frontend ฝั่ง **Admin** เพื่อลด Git Merge Conflict กับฝั่ง User

## โฟลเดอร์ที่ฝั่ง Admin รับผิดชอบ
- **Routes & Layout:** `src/app/(admin)/layout.tsx`, `src/app/(admin)/admin/...`
- **Components:** `src/components/admin/`
- **API Services:** `src/services/admin/` (เรียกใช้ `apiRequest` จาก `@/lib/api-client`)
- **Types / DTOs:** `src/types/admin/`
- **Mock Data:** `src/mocks/admin/`
- **Translations:** `src/i18n/admin/`
- **Component Docs:** `docs/components/admin/`

## ของที่ใช้ร่วมกับฝั่ง User ได้เลย (ไม่ต้องสร้างซ้ำ)
- สีและฟอนต์จาก Design System: `@/styles/design-tokens` และ `src/app/globals.css`
- HTTP Client สำหรับต่อ Backend repo: `@/lib/api-client`
- Shared Types: `@/types/shared`
- Shared Animations: `@/components/shared`

## Routes (ต้อง login ก่อน)
| Path | หน้า | ไฟล์ |
|---|---|---|
| `/admin` | Dashboard Overview | `src/app/(admin)/admin/page.tsx` |
| `/admin/project-approvals` | Project Approvals (คิว + รายละเอียด + reject dialog) | `src/app/(admin)/admin/project-approvals/page.tsx` |
| `/admin/funding-requests` | Funding Requests (คิว + รายละเอียด + reject dialog) | `src/app/(admin)/admin/funding-requests/page.tsx` |
| `/admin/users` | Users & Verification (รายชื่อ + โปรไฟล์ + ระงับบัญชี) | `src/app/(admin)/admin/users/page.tsx` |

Path ทั้งหมดอยู่ที่ `ADMIN_ROUTES` ใน `src/components/admin/shell/admin-nav.config.ts`

## Server / Client (ทำให้ไม่หนักเครื่องผู้ใช้)
- ทุกหน้า render ที่ server เป็น Server Component: layout, shell, sidebar, header, การ์ด dashboard, แถวในรายการ และช่องรีวิวทั้งหมด เลือกภาษาและจัดรูปแบบวันที่และเงินเสร็จที่ server แล้วส่งมาเป็น HTML ที่ประกอบเสร็จแล้ว browser จึงไม่ต้องโหลดตารางคำแปลทั้ง 2 ภาษา ฟังก์ชันจัดรูปแบบ หรือโค้ดที่ใช้สร้างหน้า
- `"use client"` ใช้เฉพาะชิ้นที่ต้องโต้ตอบจริง (client island):
  - shell: `AdminAuthGuard`, `AdminLocaleProvider`, `AdminLocaleSwitch`, `AdminNavLinks` (ไฮไลต์เมนูตาม path), `AdminMobileNav` (drawer)
  - ของกลาง: `AdminAnimateIn` (header เลื่อนขึ้น), `AdminScrollFadeArea`, `AdminMasterDetail` (ตัวกรอง + เลือกแถว + animation), `AdminBackButton`, `AdminReviewProvider` + `AdminDecisionFooter` (ผลการตัดสิน + reject dialog), `AdminDialog`, `AdminRejectDialog`, `AdminImageLightbox`
  - dashboard: `CategoryRadarChart` (hover + intro), `ActivityLogViewAll` (ปุ่ม View All + popup), `AnimatedCounter` (ตัวนับ จาก `components/shared`)
  - funding-requests: `MediaInspector`, `FundingDecisionPanel` (ช่อง micro-funding + Reject / Publish)
  - users: `UserAccountState.tsx` (`UserAccountProvider`, `UserStatusSwitch`, `UserAccountActions`)
- เนื้อหาที่ server render แล้ว (เช่นช่องรีวิว หรือเนื้อหาใน popup View All) ส่งเข้าไปใน client island ผ่าน props หรือ `children` (`AdminMasterDetail.items[].detail`, `ActivityLogViewAll children`) island แค่เลือกว่าจะแสดงอันไหน
- ข้อควรระวัง: ไฟล์ที่มี `"use client"` ให้ export แค่ component และ type ค่าคงที่ที่ server ต้องใช้ให้ไว้ในไฟล์ที่ไม่มี `"use client"` (เช่น `ADMIN_FILTER_ALL` อยู่ใน `AdminFilterChips.tsx`)
- Intro ของ radar ใช้ SVG `<animate>` ที่เริ่มครั้งเดียว ไม่ได้ setState ทุกเฟรม
- เมื่อต่อ backend จริงแล้วรายการยาวมาก ควรเปลี่ยนให้ server ส่งเฉพาะรายละเอียดของรายการที่เลือก (เช่น `?id=` แล้ว render ช่องรีวิวที่ server) แทนการ render ช่องรีวิวทุกรายการไว้ล่วงหน้า

## Login gate
`src/app/(admin)/layout.tsx` ครอบทุกหน้าด้วย `AdminAuthGuard` → `AdminShell`
- ไม่มี token (`localStorage.seeds_access_token`) → redirect ไป `/login?next=<path เดิม>`
- หน้ายัง render ที่ server และส่งมาเป็น HTML เพียงแต่ซ่อนไว้ (`hidden`) จนกว่า browser จะตรวจ token เสร็จ พอผ่านแล้วหน้าจึงขึ้นทันทีโดยไม่ต้องสร้างใหม่จาก JavaScript
- เป็นแค่ด่านฝั่ง UI เพราะ token อยู่ใน localStorage (ไม่มี cookie ให้ server ตรวจ) การป้องกันจริงต้องทำที่ backend โดยเช็ก `users.is_admin`

## Dashboard components (`src/components/admin/dashboard/`)
- `AdminDashboardOverview` — ประกอบทั้งหน้า
- `DashboardHeader`, `StatCardsGrid`, `CategoryRadarCard`, `ActivityLogCard`, `PriorityQueueCard`, `DashboardCard` (กรอบการ์ดที่ใช้ร่วมกัน)
- ข้อมูล: `adminDashboardService` (`src/services/admin/admin-dashboard.service.ts`) → ตอนนี้คืนค่า mock จาก `src/mocks/admin/dashboard.mock.ts`
- Types: `src/types/admin/dashboard.ts` (ชื่อ field อิงจาก database schema)
- `CategoryRadarCard` วาดแกนตามจำนวน category ที่ได้รับ (ตั้งแต่ 3 ขึ้นไป) และคำนวณสเกลวงแหวนใหม่จากข้อมูลทุกครั้ง ถ้าได้น้อยกว่า 3 จะแสดงแค่ legend ถ้าไม่มีข้อมูลจะแสดง empty state
- `page.tsx` เรียก `await connection()` เพื่อ render ใหม่ทุก request ข้อมูลจาก backend จึงไม่ถูกแช่ไว้ตอน build

## Project Approvals components (`src/components/admin/project-approvals/`)
- `ProjectApprovalsView` (server): ประกอบทั้งหน้าผ่าน `AdminReviewProvider` + `AdminMasterDetail` ในโครงเดียวกับ Funding Requests คือ header → ตัวกรองหมวดหมู่ (กดได้) → panel 2 ฝั่ง (รายการ | ช่องรีวิว) เก็บผลการตัดสินไว้ใน state เท่านั้น
- `ProjectApprovalDetail`: header → Media Inspector → รายละเอียด (นับตัวอักษรเทียบ 500 ซึ่งเป็นกติกาฝั่ง UI ไม่มีใน DB) → เครื่องมือ → ผู้สร้างและทีม (มหาวิทยาลัย, คณะ, ชั้นปี, เมือง, สมาชิกทีมจาก `project_members`) → ปุ่ม Reject / Publish ท้ายสุด ปุ่ม Publish กดได้ทันที ไม่ต้องติ๊กอะไรก่อน
- เหตุผลการ reject: `ADMIN_PROJECT_REJECTION_REASONS` ใน `src/types/admin/project-approvals.ts`
- `CategoryFilterChips.tsx` (`categoryFilterOptions()` สร้างตัวเลือกตัวกรองหมวดหมู่) และ `ApprovalRequestList.tsx` (`ApprovalRequestRow` เนื้อหา 1 แถว) ใช้ร่วมกับ Funding Requests
- ข้อมูล: `adminProjectApprovalsService` → `src/mocks/admin/project-approvals.mock.ts` (เพิ่มรายละเอียดลงบนชุดกลางใน `shared.mock.ts` ตัวเลข "Pending Credibility Reviews" บน dashboard จึงเท่ากับจำนวนรายการในหน้านี้เสมอ)

## ภาษา EN / TH
- ภาษาที่เลือกเก็บไว้ใน localStorage key `seeds_locale` (key เดียวกับฝั่ง User) และคัดลอกลง cookie `seeds_admin_locale` (`Path=/admin` จึงไม่ถูกส่งไปหน้าฝั่ง User) เพื่อให้ server render เป็นภาษานั้นได้ (`src/services/admin/admin-locale.ts`, `admin-locale.server.ts` → `getAdminLocale()`)
- `shell/AdminLocaleProvider` ทำหน้าที่ดังนี้
  - กดเปลี่ยนภาษา: บันทึกค่า แล้วเรียก `router.refresh()` ให้ server render ใหม่ state ฝั่ง client เช่นแถวที่เลือก ตัวกรอง และผลการตัดสินยังอยู่ครบ
  - ถ้าฝั่ง User หรือแท็บอื่นเปลี่ยนภาษาไว้ ตอนเปิดหน้าจะ sync cookie ให้เอง
- ปุ่มเปลี่ยนภาษาใช้ `LanguageSwitcher` ของเดิมจาก `components/user/shared` ผ่าน `shell/AdminLocaleSwitch`
- คำแปล: `src/i18n/admin/` (`admin-shell`, `admin-dashboard`, `admin-project-approvals`, `admin-funding-requests`, `admin-users`)
- ข้อมูลจาก API ใช้คอลัมน์ `name_th` / `name_en` ของ category และ university ส่วน activity log เก็บเป็นรหัส (action, reason, ยอดเงิน) แล้วนำไปประกอบเป็นประโยคตามภาษาที่เลือก

## สีและ animation ของ Dashboard
- สีหมวดหมู่ใช้ `getAdminCategoryColor()` (`components/admin/admin-category.ts`) ซึ่งดึงจาก `DESIGN_TOKENS.colors.category` ถ้าเจอหมวดที่ไม่มีใน token จะใช้สีดำ
- Radar: แสดงตัวเลขเมื่อ hover หรือ focus จุดหรือ legend และตอนโหลดหน้ากราฟจะขยายออกจากจุดกลาง (ปิดเองเมื่อผู้ใช้ตั้ง reduced motion)
- Header: ชื่อหน้าและคำอธิบายเลื่อนขึ้นจากด้านล่างตอนโหลดหรือรีเฟรชหน้า (`AdminPageHeader animateIn`) ใช้ค่าเดียวกับ hero ของหน้า landing (`fadeInSlide`: 450ms, ขึ้นจาก 12px, scale 0.99→1, `cubic-bezier(0.22,1,0.36,1)`) เขียนใหม่ด้วย Web Animations API
- Stat cards: ตัวเลขเป็นสี action (สีเดียวกับเส้นของกราฟ radar) และนับขึ้นด้วย `AnimatedCounter` จาก `components/shared` เนื้อหาเรียงจากด้านบน (ชื่อ → ตัวเลข → คำอธิบาย) ลิงก์อยู่มุมล่างขวา (`mt-auto`) จึงอยู่ระดับเดียวกันทุกการ์ด
- ปุ่ม Inspect & Review: สี่เหลี่ยมขอบมน 8px สี action พร้อมเงาฟ้า เวลา hover สีเข้มขึ้น ลอยขึ้น 2px มีแสง shimmer วิ่งผ่าน และลูกศรเลื่อนไปทางขวา ได้แรงบันดาลใจจากปุ่ม CTA ใน hero ของหน้า landing และปุ่ม Save Changes
- Activity log: เลื่อนดูได้เฉพาะในการ์ด ซ่อน scrollbar และขอบบน/ล่างจางลงเมื่อมีรายการเลยขอบออกไป (`use-scroll-fade.ts`) กด "View All" จะเปิด popup แสดงบันทึกทั้งหมด แบ่งกลุ่มตามวัน (วันนี้ / เมื่อวาน / วันที่)

## Funding Requests components (`src/components/admin/funding-requests/`)
- `FundingRequestsView` (server): ประกอบทั้งหน้าผ่าน `AdminReviewProvider` + `AdminMasterDetail` แถวที่เลือกและผลการตัดสิน (เผยแพร่/ปฏิเสธ) เก็บไว้ใน state ฝั่ง client เท่านั้น เพราะยังเป็น mock
- `FundingRequestDetail`: ช่องรีวิวทางขวา การ์ด Target Funding Goal แสดงยอดรวม milestone เทียบกับเป้าด้วย ช่อง Enable Micro-Funding อยู่ก่อนปุ่ม Reject / Publish ซึ่งอยู่ท้ายสุดของเนื้อหา (ไม่ได้ปักไว้) ต้องเลื่อนลงจนสุดก่อนจึงจะเห็นปุ่ม
- `MediaInspector`: สลับดู Banner / Video / Gallery ได้ มี pill เลื่อนตามแท็บที่เลือก และเนื้อหาเปลี่ยนแบบ fade + scale + เบลอแล้วค่อยชัด
- `FundingDecisionPanel` (client): ช่อง Enable Micro-Funding + ปุ่ม Reject / Publish
- Reject dialog: `AdminReviewProvider` เปิด `AdminRejectDialog` ส่วนกลางพร้อมเหตุผล `ADMIN_FUNDING_REJECTION_REASONS` เลือกได้หลายข้อ และพิมพ์ข้อเสนอแนะได้ไม่เกิน 500 ตัวอักษร
- ใช้ร่วมกับ Project Approvals: `ApprovalRequestRow`, `categoryFilterOptions()`
- ของกลางที่เพิ่ม: `AdminCheckbox`, `use-enter-animation.ts` (ทำ animation ด้วย Web Animations API จึงไม่ต้องแก้ globals.css)
- Mock: `src/mocks/admin/funding-requests.mock.ts` มี 3 โปรเจกต์ ซึ่งตรงกับการ์ด "Pending Funding Requests" บน dashboard และ Priority Queue ของ dashboard รวม 2 คิวแล้วแสดง 5 รายการล่าสุด
- ปุ่ม Publish: ถ้ายังไม่ติ๊ก "Enable Micro-Funding" ปุ่มจะดูจางเหมือน disabled (`aria-disabled`) แต่ยังกดได้ กดแล้วจะเลื่อนไปที่ช่อง micro-funding, focus checkbox, ขึ้นกรอบเรืองแสงสีฟ้าพร้อมสั่นเล็กน้อย และยังไม่เผยแพร่ ปุ่มอยู่ใน `AdminReviewActions.tsx` (คัดลอกจาก Save Changes ใน `/profile`)
- ปุ่มหมวดหมู่ (`categoryFilterOptions()` → `AdminFilterChips` ใน `AdminMasterDetail`) ใช้กรองคิวได้ หน้าตาคัดลอกจากปุ่มหมวดหมู่ในหน้า landing (TalentShowcaseSection) โดยไม่ได้ import ปกติเป็นพื้นขาว มีจุดสีหมวด และขอบกับตัวอักษรเข้มขึ้นเมื่อ hover ตัวที่เลือกจะเป็นพื้นสีหมวด ตัวอักษรขาว มีเงา และเมื่อเปลี่ยนหมวด รายการจะเลื่อนเข้ามาแบบ fadeInSlide ถ้าเปลี่ยนหมวดแล้วโปรเจกต์ที่เปิดดูอยู่ไม่อยู่ในหมวดนั้น ช่องรีวิวจะปิด
- รูปใน Media Inspector ไม่ถูกครอป: แสดงทั้งภาพด้วย `object-contain` บนพื้นหลังที่เป็นภาพเดียวกันแบบเบลอ (Banner และ Gallery ทั้งสองหน้า) ขนาด pixel (`project_media.width/height`) จะขึ้นที่มุมซ้ายบนเฉพาะตอน hover และมีปุ่มขยายที่มุมขวาล่าง กดแล้วเปิดภาพเต็มกลางจอด้วย `AdminImageLightbox` ปิดได้ด้วย × มุมขวาบน, Escape หรือคลิกนอกภาพ บนจอสัมผัสปุ่มขยายจะแสดงตลอด
- วิดีโอ: ถ้ามี URL ของไฟล์จริง (`project_media.storage_key`) จะเล่นด้วย `<video controls>` และใช้ภาพจาก `thumbnail_key` เป็นปก ตอนนี้ mock ยังไม่มีไฟล์วิดีโอ (`url` ว่าง) จึงแสดงแค่ภาพตัวอย่างพร้อมปุ่ม play

## Users & Verification (`src/components/admin/users/`)
- `UsersView` (server): ประกอบทั้งหน้าผ่าน `UserAccountProvider` + `AdminMasterDetail` (โครงเดียวกับ Funding Requests) มีตัวกรองบทบาท All Users / Student Creator / Supporter เก็บผลระงับหรือเปิดใช้บัญชีไว้ใน state เท่านั้น
- `UserList.tsx` (`UserListRow`): server เตรียมเวลาและป้ายสถานะไว้ทั้งแบบปกติและแบบถูกระงับ แล้ว `UserStatusSwitch` เลือกแสดงตามผล Suspend / Reactivate แต่ละแถวแสดง บทบาท, เวลาใช้งานล่าสุดหรือเวลาที่ถูกระงับ, ชื่อ, ป้ายสถานะ (Verified / Unverified / Suspended) และบรรทัดรอง ถ้าเป็นนักศึกษาจะเป็นมหาวิทยาลัยกับคณะ (ชั้นปี) ถ้าเป็นผู้สนับสนุนจะเป็นอีเมลกับเมือง
- `UserDetail`: ส่วนหัว → การตรวจโดเมนมหาวิทยาลัยหรือการยืนยันอีเมล → ข้อมูลโปรไฟล์ → สรุปผลงาน → โปรเจกต์ที่เกี่ยวข้องหรือที่สนับสนุน → ปุ่ม Suspend / Reactivate ท้ายสุด (Suspend ต้องยืนยันใน `AdminDialog` ก่อน)
- `user-helpers.ts`: คำนวณชั้นปีจาก `student_profiles.graduation_year` (สมมติว่าหลักสูตร 4 ปี และปีการศึกษาเริ่มเดือนสิงหาคม), ป้ายสถานะ และตรวจว่าอีเมลอยู่บนโดเมน `university_sso_configs.email_domain` หรือไม่
- ข้อมูล: `adminUsersService` → `src/mocks/admin/users.mock.ts` (ผูกกับ mock หน้าอื่น: Pawat ↔ Hydroponic ที่รอตรวจ, Pimchanok ↔ Dengue ที่รอเปิดระดมทุน, Pawarit ↔ Campus Parking ที่ถูก reject)
- ข้อมูลที่ schema ยังไม่มี (ดูใน `src/types/admin/users.ts`): `city`, เวลาที่ถูกระงับบัญชี และหมวดหมู่ที่นักศึกษาสนใจ

## ของกลางใน `src/components/admin/`
- `AdminPageHeader` (server): หัวหน้าแต่ละหน้า ใส่ `animateIn` ได้ (`AdminAnimateIn`)
- `AdminMasterDetail` (client): กรอบรายการ | ช่องรีวิว ที่ใช้ร่วมกันใน Project Approvals, Funding Requests และ Users มีตัวกรอง การเลือกแถว animation และปุ่ม Back บนจอเล็ก (`AdminBackButton`)
- `AdminReviewProvider` + `AdminDecisionFooter` (client): เก็บผลการตัดสินและเปิด reject dialog
- `AdminDialog`: popup ที่ render ผ่าน portal ไปที่ `<body>` เบลอทั้งหน้าด้านหลัง ปุ่ม × เป็นสี่เหลี่ยมขอบมนและอยู่ในส่วนที่เลื่อน จึงเลื่อนหายไปพร้อมหัวข้อ ซ่อน scrollbar และขอบจาง ปิดได้ด้วย × / Escape / คลิกด้านนอก
- `AdminFilterChips`: ปุ่มกรองแบบเลือกได้ทีละอัน ในสไตล์ของหน้า landing สีค่อยๆ เปลี่ยนภายใน 300ms และจุดสีค่อยๆ หดหาย ปุ่มข้างๆ จึงไม่กระตุก
- `use-stagger-enter.ts`: เมื่อเปลี่ยนตัวกรอง แถวในรายการจะค่อยๆ ปรากฏและเลื่อนขึ้น 8px ทีละแถว (520ms, หน่วงแถวละ 45ms) ใช้ใน Project Approvals, Funding Requests และ Users
- `AdminRejectDialog`: popup Reject & Comments ที่ใช้ร่วมกัน ส่งรายการเหตุผลเข้าไปได้
- `AdminReviewActions`: `RejectButton`, `PublishButton` (รองรับ `locked`) และ `DecisionStatus`
- `AdminSelectableRow`: แถวในรายการที่กดเลือกได้ (พื้นฟ้าอ่อนและแถบซ้าย) ใช้ใน Funding Requests และ Users
- `AdminStatusBadge`: ป้ายสถานะที่ใช้สี status จาก design-tokens
- `AdminCheckbox`, `use-enter-animation.ts` (เริ่มใน layout effect จึงไม่กระพริบ), `use-scroll-fade.ts`
