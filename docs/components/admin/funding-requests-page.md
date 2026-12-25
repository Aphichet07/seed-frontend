# คู่มือโครงสร้าง Component — หน้า Funding Requests (`/admin/funding-requests`)

อ้างอิงจาก: Figma หน้า Admin Funding Requests + `database_schema.pdf`  
ไฟล์หน้าหลัก (Route): `src/app/(admin)/admin/funding-requests/page.tsx` (รับ `?id=<projectPublicId>` เพื่อเปิดช่องรีวิวของคำขอนั้นทันที)  
กรอบหน้าและของกลางดูที่ [README.md](README.md)

---

## แผนผังตำแหน่งบนหน้าจอ (เรียงจากบนลงล่าง)

```text
1. [ AdminPageHeader ]          ← "Funding Requests (Plans & Milestones)" + ปุ่ม EN/TH
2. [ AdminFilterChips ]         ← ตัวกรองหมวด (แบบเดียวกับ Project Approvals)
3. [ AdminMasterDetail ]        ← panel 2 ฝั่ง
   ├─ ซ้าย: รายการคำขอ (ApprovalRequestRow)
   └─ ขวา: ช่องรีวิว
       ├─ ยังไม่เลือก → [ AdminQueueOverview ]  ← ตัวเลขคิว + What to check + Review oldest request
       └─ เลือกแล้ว  → [ FundingRequestDetail ]
           ├─ Header              ← ป้ายหมวด, ส่งเมื่อ (เวลาสัมพัทธ์), ชื่อโปรเจกต์, tagline
           ├─ Media               ← [ MediaInspector ]
           ├─ Project Description ← จำนวนตัวอักษร
           ├─ Tools
           ├─ Evidence Links      ← [ EvidenceLinks ]
           ├─ Creator             ← avatar, ชื่อ · Project owner, มหาวิทยาลัย, อีเมล
           ├─ Funding plan        ← การ์ด Target Funding Goal | การ์ด Campaign End Date
           ├─ Milestones          ← รายการไมล์สโตน + แถว "Milestones total ฿X of ฿Y goal"
           └─ [ FundingDecisionPanel ] ← ช่อง Enable Micro-Funding + ปุ่ม Reject / Approve
4. [ AdminRejectDialog ]        ← popup Reject & Comments
```

---

## ระยะและขนาดหลัก (Desktop 1440px)

| ส่วน | ค่า |
| :--- | :--- |
| Panel | เหมือน Project Approvals: รายการ `300–360px` + ช่องรีวิวที่เหลือ |
| การ์ด Funding plan | 2 คอลัมน์ตั้งแต่ sm ตัวเลข `24px` สี action |
| Campaign End Date | วันที่จาก `funding_rounds.closes_at` ไม่มีจุลภาค เช่น "Jan 21 2027" |
| แถว Milestones total | พื้นฟ้าอ่อน ถ้ายอดรวมไม่เท่าเป้าเป็นพื้นแดงอ่อน + ข้อความเตือน |
| Media stage | แท็บเลื่อนเข้าตามทิศ `0.42s`, ภาพไม่ถูกครอป (`object-contain` บนพื้นภาพเดียวกันแบบเบลอ) |

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **FundingRequestsView** | `funding-requests/FundingRequestsView.tsx` | ประกอบทั้งหน้าผ่าน `AdminReviewProvider` + `AdminMasterDetail` (Server) ผลการตัดสินเก็บใน state ฝั่ง client เท่านั้น | ไม่ |
| **FundingRequestDetail** | `funding-requests/FundingRequestDetail.tsx` | ช่องรีวิวของคำขอ 1 รายการ ตามแผนผังด้านบน (ปุ่มอยู่ท้ายเนื้อหา ต้องเลื่อนลงจนสุด) | ไม่ |
| **FundingDecisionPanel** | `funding-requests/FundingDecisionPanel.tsx` | ช่อง Enable Micro-Funding + ปุ่ม Reject / Approve (Client) ถ้ายังไม่ติ๊ก ปุ่ม Approve ดูจาง (`aria-disabled`) แต่กดได้ กดแล้วเลื่อนไปที่ช่อง focus checkbox ขึ้นกรอบเรืองแสงสีแดง (`colors.status.error`) และสั่นเล็กน้อย | ไม่ |
| **MediaInspector** | `shared/review/MediaInspector.tsx` | แท็บ Banner / Video / Gallery มี pill เลื่อนตามแท็บ และเนื้อหาเลื่อนเข้าจากฝั่งของแท็บที่กด — รายละเอียดด้านล่าง | ใช้ร่วมกับ Project Approvals |
| **EvidenceLinks** | `shared/review/EvidenceLinks.tsx` | ลิงก์หลักฐาน 3 ช่อง (ดู [project-approvals-page.md](project-approvals-page.md)) | ใช้ร่วมกับ Project Approvals |
| **AdminImageLightbox** | `shared/ui/AdminImageLightbox.tsx` | ปุ่มขยายมุมขวาล่างของภาพ เปิดภาพเต็มจอ ปิดด้วย × / Escape / คลิกนอกภาพ | ใช้ร่วมกับ Project Approvals |
| **AdminReviewActions** | `shared/review/AdminReviewActions.tsx` | `RejectButton`, `PublishButton` (ข้อความ Approve, คัดลอกแบบจาก Save Changes ใน `/profile`), `DecisionStatus` | ใช้ร่วมกับ Project Approvals |
| **AdminRejectDialog** | `shared/review/AdminRejectDialog.tsx` | เหตุผล `ADMIN_FUNDING_REJECTION_REASONS` เลือกได้หลายข้อ + ข้อเสนอแนะไม่เกิน 500 ตัวอักษร | ใช้ร่วมกับ Project Approvals |

### รายละเอียด `MediaInspector`

- **Banner:** แสดงทั้งภาพ ขนาด pixel (`project_media.width/height`) ขึ้นมุมซ้ายบนตอน hover
- **Video:** มี URL ไฟล์จริง (`storage_key`) จะเล่นด้วย `<video controls>` ใช้ `thumbnail_key` เป็นปก ตอนนี้ Mock ยังไม่มีไฟล์ จึงแสดงภาพตัวอย่างพร้อมปุ่ม play
- **Gallery (carousel):** ภาพใหญ่ทีละภาพตามลำดับที่อัปโหลด ปุ่มเลื่อนซ้าย/ขวาเป็นสี่เหลี่ยมดำโปร่ง (แบบเดียวกับปุ่มขยาย) ขึ้นตอน hover ภาพเลื่อนตามทิศที่กด `0.42s` วนได้ ใช้ปุ่มลูกศรบนคีย์บอร์ดได้ มุมขวาบนบอกลำดับ "2 / 6" ด้านล่างมีภาพเล็ก ภาพที่กำลังดูมีกรอบฟ้า บนจอสัมผัสปุ่มขยายแสดงตลอด

---

## ไฟล์ข้อมูล, แปลภาษา และการเชื่อมต่อ Backend Repo (NestJS)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/admin/funding-requests.ts` | `AdminFundingRequestsDto`, `AdminFundingRequestDto` (media, links, funding: `targetMinor` / `closesAt` / `minPledgeMinor`, milestones), `ADMIN_FUNDING_REJECTION_REASONS`, `ADMIN_REJECTION_SUGGESTION_MAX` |
| **Mock Data** | `src/mocks/admin/funding-requests.mock.ts` | 3 โปรเจกต์ (สิ้นสุด 21 ม.ค. / 23 ม.ค. / 5 ก.พ. 2027) ตรงกับการ์ด Pending Funding Requests บน Overview |
| **Service** | `src/services/admin/admin-funding-requests.service.ts` | `adminFundingRequestsService` ตอนนี้คืน Mock — **Backend ยังไม่มี Endpoint คิวคำขอระดมทุน** |
| **Translations** | `src/i18n/admin/admin-funding-requests.translations.ts` | ข้อความ EN / TH (`plan.endDate`, `milestones.total` / `ofGoal`, ปุ่ม Approve / อนุมัติ, `links`) |

---

## สิ่งที่ยังต้องทำต่อ

- [ ] Endpoint คิวคำขอระดมทุน + อนุมัติ (เปิด micro-funding) / ปฏิเสธ แล้วเปลี่ยน Service จาก Mock
- [ ] ไฟล์วิดีโอจริงใน Mock / Storage (ตอนนี้ `url` ว่าง)
- [ ] ตกลงกติกาว่ายอดรวม Milestones ต้องเท่าเป้าหมายหรือไม่ (ตอนนี้แค่เตือนเป็นสีแดง ไม่ได้บล็อกการอนุมัติ)
