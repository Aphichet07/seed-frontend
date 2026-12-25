# คู่มือโครงสร้าง Component — หน้า Overview (`/admin`)

อ้างอิงจาก: Figma หน้า Admin Overview + `database_schema.pdf`  
ไฟล์หน้าหลัก (Route): `src/app/(admin)/admin/page.tsx`  
กรอบหน้า (Sidebar / ภาษา / Login gate) ดูที่ [README.md](README.md)

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ DashboardHeader ]          ← ชื่อหน้า "Overview" + ปุ่ม EN/TH
2. [ StatCardsGrid ]            ← การ์ดตัวเลข 4 ใบ (เรียงแถวเดียวตั้งแต่ xl)
   ├─ Pending Credibility Reviews  (ลิงก์ Inspect → /admin/project-approvals)
   ├─ Pending Funding Requests     (ลิงก์ Verify Plans → /admin/funding-requests)
   ├─ Active Live Campaigns
   └─ Total Funding
3. แถวกลาง (2 คอลัมน์ตั้งแต่ 1280px / ต่ำกว่านั้นเรียงซ้อนกัน)
   ├─ [ CategoryRadarCard ]     ← ซ้าย: กว้างเท่าเนื้อหา (504px)
   │   └─ [ CategoryRadarChart ]  ← ปุ่มเลือกกราฟ 3 ปุ่ม → กราฟ radar → Legend
   └─ [ ActivityLogCard ]       ← ขวา: บันทึกล่าสุด 12 รายการ + ปุ่ม View All → /admin/log
4. [ PriorityQueueCard ]        ← คิวที่ส่งเข้ามาล่าสุด 5 รายการ + ปุ่ม Review
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| ระยะห่างระหว่าง Section | `32px` (มือถือ `24px`) |
| Stat cards | 4 คอลัมน์ตั้งแต่ xl (1280px), 2 คอลัมน์ตั้งแต่ sm, ช่องว่าง `16px` |
| แถวกลาง | `grid-cols-[auto_minmax(0,1fr)]` ตั้งแต่ 1280px, ช่องว่าง `24px` |
| การ์ด Radar | กว้าง `504px` (แถวปุ่ม 462px ทั้ง EN และ TH) |
| การ์ด Activity log | ใช้พื้นที่ที่เหลือ เลื่อนดูภายในการ์ด |
| Priority Queue | ตารางคอลัมน์ 5 คอลัมน์ตั้งแต่ xl, ต่ำกว่านั้นเป็นการ์ด (2 ใบต่อแถวตั้งแต่ sm) |
| กรอบการ์ด (`DashboardCard`) | ขอบมน `16px`, padding `20px` (มือถือ `16px`) |
| ปุ่ม Review | ขอบมน `8px` สี action ไม่มีเงา |

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **AdminDashboardOverview** | `dashboard/AdminDashboardOverview.tsx` | ประกอบทั้งหน้าตามแผนผังด้านบน | ไม่ (เฉพาะหน้านี้) |
| **DashboardHeader** | `dashboard/DashboardHeader.tsx` | ส่งชื่อหน้าเข้า `AdminPageHeader` (ไม่มีคำอธิบาย ไม่มี animation) | ไม่ |
| **StatCardsGrid** | `dashboard/StatCardsGrid.tsx` | การ์ดตัวเลข 4 ใบ: ตัวเลขสี action นับขึ้นด้วย `AnimatedCounter` (`components/shared`) เรียง ชื่อ → ตัวเลข → คำอธิบาย ลิงก์อยู่มุมล่างขวาระดับเดียวกันทุกการ์ด | ไม่ |
| **CategoryRadarCard** | `dashboard/CategoryRadarCard.tsx` | การ์ดหัวข้อ "Category Matrix Analytics" ถ้ามีหมวดตั้งแต่ 3 ขึ้นไปจะแสดงกราฟ น้อยกว่า 3 แสดงเป็นรายการตัวเลข ไม่มีข้อมูลแสดง empty state | ไม่ |
| **CategoryRadarChart** | `dashboard/CategoryRadarChart.tsx` | กราฟ radar ด้วย **Recharts** (`RadarChart`, Client) — ดูรายละเอียดด้านล่าง | ไม่ |
| **ActivityLogCard** | `dashboard/ActivityLogCard.tsx` | บันทึกล่าสุด 12 รายการ ใช้ `AdminActivityRow` แถวเดียวกับหน้า Log เวลาแสดงเป็น "22 Dec 2026  14:05" (TH "22 ธ.ค. 2569  14:05") คอลัมน์ตรงกันทุกแถว ไม่มี "Yesterday" ไม่มีจุด "·" เลื่อนภายในการ์ดด้วย `AdminScrollFadeArea` | แถว (`AdminActivityRow`) ใช้ร่วมกับหน้า Log |
| **PriorityQueueCard** | `dashboard/PriorityQueueCard.tsx` | รวมคิว Credibility + Funding แสดง 5 รายการล่าสุด (Project & Creator, Category, Review Stage, Submitted, Action) ปุ่ม Review ไปที่ `/admin/project-approvals?id=<projectPublicId>` หรือ `/admin/funding-requests?id=…` แล้วเปิดช่องรีวิวของโปรเจกต์นั้นทันที | ไม่ |
| **DashboardCard** | `dashboard/DashboardCard.tsx` | กรอบการ์ด (หัวข้อ + คำอธิบาย + ปุ่มมุมขวา) ของ 3 การ์ดด้านบน | ใช้ได้ในโฟลเดอร์ dashboard |

### รายละเอียด `CategoryRadarChart`

- **ปุ่มเลือกกราฟ 3 ปุ่ม** เรียงแถวเดียว: Submitted projects (ค่าเริ่มต้น, ฟ้า `colors.action`), Pending credibility (แดง `colors.status.error`), Pending funding (เหลือง `colors.status.pending`) ชื่อกับจำนวนอยู่บรรทัดเดียวกัน
  - ปุ่มที่เลือก: พื้นเป็นสีของกราฟ ตัวอักษรขาว จุดสีหดหายไป (แบบเดียวกับตัวกรองในหน้าคิว)
  - ปุ่มที่ไม่ได้เลือก: พื้นขาว ตัวอักษรดำ มีจุดสี
  - จอแคบกว่าแถวปุ่ม: เลื่อนซ้าย/ขวาได้ (ซ่อน scrollbar ขอบฝั่งที่ยังมีปุ่มจะจาง) กดปุ่มแล้วปุ่มนั้นเลื่อนมาอยู่กลางแถว
- **กราฟ:** แสดงทีละกราฟ วงแหวน 4 วงระยะเท่ากัน ค่านอกสุดคำนวณจากข้อมูลของกราฟนั้น (เช่น max 18 → 20, max 1 → 4) จำนวนแกนเท่ากับจำนวนหมวด
- **Intro** (เข้าหน้า / รีเฟรช / เปลี่ยนกราฟ): วงแหวนวาดตัวเองตามเข็มนาฬิกาจากด้านบน (0.75 วินาที) รูปกราฟและจุดขยายออกจากจุดกลาง (0.9 วินาที) ปิดเมื่อผู้ใช้ตั้ง reduced motion
- **Legend:** ชื่อหมวด 4 อันอยู่กึ่งกลางใต้กราฟ 2 คอลัมน์ (จอต่ำกว่า 420px เป็นคอลัมน์เดียว) ชื่อหมวดเขียน "&" เป็น "/" (เช่น "Science / Tech")
- **Hover** จุดหรือหมวดใน Legend: จุดของหมวดนั้นใหญ่ขึ้นและตัวเลขขึ้นใต้กราฟ
- **Library:** `recharts` (`RadarChart` + `PolarGrid` วงแหวน 4 วง / เส้นแกน + `PolarAngleAxis` + `PolarRadiusAxis` กำหนดสเกล + `Radar` รูปกราฟและจุดสีหมวด) กล่องกราฟกว้าง `240px` วงนอกสุด `80%` (รัศมี 96px) การขยายรูปกราฟจากจุดกลางเป็น animation ของ Recharts ส่วนการวาดวงแหวนใช้ CSS `@starting-style` (`starting:`)
- สีหมวดมาจาก `getAdminCategoryColor()` (`DESIGN_TOKENS.colors.category`) ท้ายไฟล์ยังเก็บโค้ด Recharts เวอร์ชันเก่า (3 กราฟซ้อนกัน + Tooltip) เป็นคอมเมนต์

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/admin/dashboard.ts` | `AdminDashboardOverviewDto` (generatedAt, stats, categories, recentActivity, priorityQueue) และ `AdminModerationLogDto` ชื่อ field อิงจาก database schema |
| **Mock Data** | `src/mocks/admin/dashboard.mock.ts` | ตัวเลขนับจากคิวจริงใน `project-approvals.mock.ts` และ `funding-requests.mock.ts` ตัวเลขบนการ์ดจึงตรงกับจำนวนในหน้าคิวเสมอ บันทึก 12 รายการแรกมาจาก `logs.mock.ts` |
| **Service** | `src/services/admin/admin-dashboard.service.ts` | `adminDashboardService` ตอนนี้คืน Mock — **Backend ยังไม่มี Endpoint สรุปภาพรวมของ Admin** |
| **Translations** | `src/i18n/admin/admin-dashboard.translations.ts` | ข้อความ EN / TH ของทุกการ์ด + ถ้อยคำของบันทึก (`activity`) ที่หน้า Log ใช้ร่วมด้วย |

---

## สิ่งที่ยังต้องทำต่อ

- [ ] Endpoint สรุปภาพรวม (ตัวเลข 4 การ์ด, จำนวนโปรเจกต์ต่อหมวด, คิวล่าสุด) แล้วเปลี่ยน `adminDashboardService` จาก Mock
- [ ] Total Funding / Active Live Campaigns ดึงจาก `funding_rounds` และ `transactions` จริง
- [ ] ตารางบันทึกการตรวจสอบ (audit log) ใน Backend สำหรับ `ActivityLogCard`
