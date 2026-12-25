# คู่มือโครงสร้าง Component — หน้า Log (`/admin/log`)

อ้างอิงจาก: Figma การ์ด Recent Moderation Activity Log + `database_schema.pdf`  
ไฟล์หน้าหลัก (Route): `src/app/(admin)/admin/log/page.tsx`  
เข้าได้จากเมนู Log ใน Sidebar (กลุ่ม Operations) หรือปุ่ม View All ในการ์ด Activity ของหน้า Overview  
กรอบหน้าและของกลางดูที่ [README.md](README.md)

> ชื่อโฟลเดอร์ใช้ `log` ไม่ใช่ `logs` เพราะ `.gitignore` ของ repo ไม่รับโฟลเดอร์ชื่อ `logs`

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ AdminPageHeader ]          ← "Moderation Log" + ปุ่ม EN/TH
2. [ ModerationLogList ]
   ├─ ช่องค้นหา                  ← หน้าตาคัดลอกจาก search bar หน้า Explore (ไม่ได้ import)
   ├─ [ AdminFilterChips ]      ← All Activity / Approved Project / Approved Funding / Rejected Project / Rejected Funding
   ├─ จำนวนรายการ                ← เปลี่ยนเป็นจำนวนผลค้นหาเมื่อพิมพ์
   └─ ลิสต์บันทึก (ลิสต์เดียว ไม่แบ่งตามวัน)
       └─ [ AdminActivityRow ] × n  ← ไอคอน + ข้อความ | วันที่ | เวลา
                                      by <ชื่อ admin>
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| คอลัมน์แถว | `ADMIN_ACTIVITY_TABLE_COLUMNS` = `grid-cols-[minmax(0,1fr)_auto_auto]` + CSS subgrid วันที่และเวลาจึงเริ่มตรงกันทุกแถว (ตัวเลขของฟอนต์ LINE Seed กว้างไม่เท่ากัน) |
| รูปแบบเวลา | "22 Dec 2026  14:05" / TH "22 ธ.ค. 2569  14:05" (เวลากรุงเทพ, ไม่มีจุด "·") |
| ชื่อ admin | บรรทัดใต้เวลา "by Apichet C." |
| Animation | แถวค่อยๆ ปรากฏทีละแถวเมื่อเปลี่ยนตัวกรอง (`use-stagger-enter`) |

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **LogsView** | `log/LogsView.tsx` | ประกอบหน้า (Server): render ทุกแถวที่ server และเตรียม `searchText` ของแต่ละแถว (ชื่อการกระทำ, ประโยคบันทึก, ชื่อโปรเจกต์, ชื่อ admin, วันที่, เวลา) | ไม่ |
| **ModerationLogList** | `log/ModerationLogList.tsx` | ช่องค้นหา + ตัวกรอง action (Client) กรองทันทีที่พิมพ์ ทุกคำที่พิมพ์ต้องเจอ ใช้คู่กับตัวกรองได้ ไม่เจอเลยแสดงข้อความ empty | ไม่ |
| **AdminActivityRow** | `shared/ui/AdminActivityRow.tsx` | แถวบันทึก 1 รายการ + `describeAdminActivity()` ประกอบประโยคตามภาษา (ถ้อยคำจาก `ADMIN_DASHBOARD_TRANSLATIONS.activity`) | ใช้ร่วมกับการ์ด Activity ในหน้า Overview |
| **admin-format** | `shared/utils/admin-format.ts` | `formatLogTimestamp(iso, locale)` คืน `{ date, time }` | ทุกหน้า |

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/admin/dashboard.ts` | `AdminModerationLogDto`, `AdminModerationActivityDto` เก็บเป็นรหัส (action, reason, ยอดเงิน) + `adminDisplayName` แล้วนำไปประกอบเป็นประโยคตามภาษา |
| **Mock Data** | `src/mocks/admin/logs.mock.ts` | `MOCK_ADMIN_MODERATION_LOG` 23 รายการ (8–22 ธ.ค. 2026) ทำโดย admin 3 คน: Apichet C. (admin ที่ล็อกอินใน Mock), Siriporn K., Thanawat P. การ์ดในหน้า Overview ใช้ 12 รายการแรก |
| **Service** | `src/services/admin/admin-logs.service.ts` | `adminLogsService.getLog()` ตอนนี้คืน Mock — **Backend ยังไม่มีตารางหรือ Endpoint สำหรับ audit log** |
| **Translations** | `src/i18n/admin/admin-logs.translations.ts` | ข้อความ EN / TH ของหน้า (`by`, `search { placeholder, button, empty }`, ตัวกรอง) |

---

## สิ่งที่ยังต้องทำต่อ

- [ ] ตาราง audit log ใน Backend (เช่น `admin_actions`: admin, การกระทำ, โปรเจกต์, เหตุผล, เวลา) + Endpoint แล้วเปลี่ยน `adminLogsService` จาก Mock
- [ ] แบ่งหน้า / โหลดเพิ่ม และค้นหาที่ฝั่ง server เมื่อบันทึกมีจำนวนมาก (ตอนนี้ค้นหาในเบราว์เซอร์)
