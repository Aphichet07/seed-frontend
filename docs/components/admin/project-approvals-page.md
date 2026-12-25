# คู่มือโครงสร้าง Component — หน้า Project Approvals (`/admin/project-approvals`)

อ้างอิงจาก: Figma หน้า Admin Project Approvals + `database_schema.pdf`  
ไฟล์หน้าหลัก (Route): `src/app/(admin)/admin/project-approvals/page.tsx` (รับ `?id=<projectPublicId>` เพื่อเปิดช่องรีวิวของคำขอนั้นทันที)  
กรอบหน้าและของกลางดูที่ [README.md](README.md)

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ AdminPageHeader ]          ← "Project Approvals (Credibility & Evidence)" + ปุ่ม EN/TH
2. [ AdminFilterChips ]         ← ตัวกรองหมวด: All / Science / Tech / Art / Design / Film / Animation / Game Development
3. [ AdminMasterDetail ]        ← panel 2 ฝั่ง
   ├─ ซ้าย: รายการคำขอ (AdminSelectableRow + ApprovalRequestRow)
   └─ ขวา: ช่องรีวิว
       ├─ ยังไม่เลือก → [ AdminQueueOverview ]  ← ตัวเลขคิว + What to check + Review oldest request
       └─ เลือกแล้ว  → [ ProjectApprovalDetail ]
           ├─ Header        ← ป้ายหมวด, วันที่ส่ง, ชื่อโปรเจกต์, tagline
           ├─ Media         ← [ MediaInspector ] แท็บ Banner / Video / Gallery
           ├─ Project Description ← นับตัวอักษรเทียบ 500 (เกินเป็นสีแดง)
           ├─ Tools         ← ป้ายเครื่องมือ
           ├─ Evidence Links ← [ EvidenceLinks ]
           ├─ Team          ← ผู้สร้าง (มหาวิทยาลัย, คณะ • ชั้นปี • เมือง) + Teammates (n): ป้ายแถวละ 2 คน
           └─ [ AdminDecisionFooter ] ← ปุ่ม Reject / Approve ท้ายสุด
4. [ AdminRejectDialog ]        ← popup Reject & Comments (เปิดจากปุ่ม Reject)
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| Panel | ขอบมน `16px`, 2 คอลัมน์ตั้งแต่ lg: รายการ `300–360px` + ช่องรีวิวที่เหลือ |
| ต่ำกว่า lg | แสดงทีละฝั่ง: รายการ → กดแล้วเป็นช่องรีวิวพร้อมปุ่ม Back |
| ช่องรีวิว | padding `24px` (มือถือ `16px`) ระยะระหว่างหัวข้อ `24px` เลื่อนภายในช่อง |
| ชื่อโปรเจกต์ | `20px` |
| หัวข้อในช่องรีวิว | Media, Project Description, Tools, Evidence Links, Team |
| ป้าย Teammates | แถวละ 2 คน (2 คนแรกอยู่บรรทัดเดียวกับหัวข้อ คนที่ 3 ขึ้นบรรทัดใหม่) |

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **ProjectApprovalsView** | `project-approvals/ProjectApprovalsView.tsx` | ประกอบทั้งหน้าผ่าน `AdminReviewProvider` + `AdminMasterDetail` (Server) ผลการตัดสินเก็บใน state ฝั่ง client เท่านั้น | ไม่ |
| **ProjectApprovalDetail** | `project-approvals/ProjectApprovalDetail.tsx` | ช่องรีวิวของคำขอ 1 รายการ ตามแผนผังด้านบน | ไม่ |
| **year-of-study** | `project-approvals/year-of-study.ts` | แปลงปีที่จบ (`graduation_year`) เป็นชั้นปี | ไม่ |
| **AdminMasterDetail** | `shared/review/AdminMasterDetail.tsx` | ตัวกรอง + เลือกแถว + เปิดด้วย `?id=` + ปุ่ม Back | ใช้ร่วมกับ Funding Requests |
| **ApprovalRequestRow** | `shared/review/ApprovalRequestRow.tsx` | เนื้อหา 1 แถวในรายการ | ใช้ร่วมกับ Funding Requests |
| **AdminQueueOverview** | `shared/review/AdminQueueOverview.tsx` | ก่อนเลือกคำขอ: ตัวเลขคิว, สิ่งที่ต้องตรวจ (อีเมล .ac.th, ลิงก์หลักฐาน, กติกาสื่อ) และปุ่ม Review oldest request | ใช้ร่วมกับ Funding Requests |
| **MediaInspector** | `shared/review/MediaInspector.tsx` | แท็บ Banner / Video / Gallery — รายละเอียดใน [funding-requests-page.md](funding-requests-page.md) | ใช้ร่วมกับ Funding Requests |
| **EvidenceLinks** | `shared/review/EvidenceLinks.tsx` | ลิงก์จาก `project_links` 3 ช่องตามฟอร์มส่งโปรเจกต์: Presentation Video URL (`video`) เต็มแถว, Evidence Link (`github`, `demo`, `website`) และ Design / Prototype Link (`figma`) คู่กัน ลิงก์อยู่ในกล่องแบบช่องกรอกและเปิดในแท็บใหม่ ไม่มีลิงก์แสดง "Not provided" ในกรอบเส้นประ | ใช้ร่วมกับ Funding Requests |
| **AdminDecisionFooter** | `shared/review/AdminDecisionFooter.tsx` | ปุ่ม Reject / Approve (ไม่ต้องติ๊กอะไรก่อน) แล้วแสดงสถานะหลังตัดสิน | หน้าคิวอื่นได้ |
| **AdminRejectDialog** | `shared/review/AdminRejectDialog.tsx` | เลือกเหตุผล `ADMIN_PROJECT_REJECTION_REASONS` ได้หลายข้อ + ข้อเสนอแนะไม่เกิน 500 ตัวอักษร | ใช้ร่วมกับ Funding Requests |
| **category-filter** | `shared/review/category-filter.ts` | `categoryFilterOptions()` ชื่อหมวดเขียน "&" เป็น "/" ผ่าน `getAdminCategoryName()` | ใช้ร่วมกับ Funding Requests |

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/admin/project-approvals.ts` | `AdminProjectApprovalsDto`, `AdminProjectApprovalDetailDto` (creator, teammates จาก `project_members`, links จาก `project_links`, media), `ADMIN_PROJECT_REJECTION_REASONS`, `ADMIN_PROJECT_DESCRIPTION_LIMIT` (500 เป็นกติกาฝั่ง UI ไม่มีใน DB) |
| **Mock Data** | `src/mocks/admin/project-approvals.mock.ts` + `shared.mock.ts` | คำขอ 4 รายการ (1 รายการต่อหมวด) ตัวเลข Pending Credibility Reviews บน Overview จึงเท่ากับจำนวนในหน้านี้เสมอ |
| **Service** | `src/services/admin/admin-project-approvals.service.ts` | `adminProjectApprovalsService` ตอนนี้คืน Mock — **Backend ยังไม่มี Endpoint คิวรอตรวจ** |
| **Translations** | `src/i18n/admin/admin-project-approvals.translations.ts` | ข้อความ EN / TH (ปุ่ม Approve / อนุมัติ, `links` ของ Evidence Links, เหตุผลการ reject) |

---

## สิ่งที่ยังต้องทำต่อ

- [ ] Endpoint คิวรอตรวจ + อนุมัติ / ปฏิเสธ (พร้อมเหตุผลและข้อเสนอแนะ) แล้วเปลี่ยน Service จาก Mock
- [ ] สถานะ `pending_review` / `rejected` ของโปรเจกต์ใน schema (ตอนนี้ยังไม่มี)
- [ ] ชื่อย่อมหาวิทยาลัย: schema ยังไม่มีคอลัมน์ ตอนนี้ใช้ `universitySlug` ตัวพิมพ์ใหญ่แทน
- [ ] เมื่อรายการยาวมาก ให้ server render เฉพาะช่องรีวิวของคำขอที่เลือก (`?id=`) แทนการ render ทุกรายการไว้ล่วงหน้า
