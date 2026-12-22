# คู่มือโครงสร้าง Component — หน้า Create Project (`/projects/create` และ `/projects/[slug]`)

อ้างอิงจาก:
- **Figma:** `Mockup- Create` (nodes `260:254`, `263:327`, `268:424`, `268:572`)
- **Jira:** `PS-03` (สร้างผลงานใหม่) และ `PS-13` (อัปโหลดรูปประกอบหลายรูป ย่อขนาดอัตโนมัติ และเลือกรูปปก)
- **Routes:** `src/app/(user)/projects/create/page.tsx` และ `src/app/(user)/projects/[slug]/page.tsx`

---

## แผนผังตำแหน่งบนหน้าจอ

```text
1. [ AppNavbar ]              ← แถบเมนู Sticky iOS 26 Liquid Glass (Explore, Progress, Profile + EN/TH)
2. [ Back Link + Title ]      ← ← Back To Profile + Create Project
3. [ CreateProjectStepper ]   ← แถบความคืบหน้า 4 ขั้นตอน (Basic Info → Upload Media → Teammate & Funding → Verify & Submit)
4. [ Wizard Card (4 Steps) ]  ← ฟอร์ม 4 ขั้นตอน:
                                • Step 1: ภาพปก (Banner), ชื่อผลงาน*, คำอธิบายสั้น* (≤ 200 ตัวอักษร), หมวดหมู่*, คณะ, ชั้นปี
                                • Step 2: แกลเลอรีรูปประกอบ (JPG/PNG ≤ 5MB, สูงสุด 10 รูป, ย่อขนาดอัตโนมัติผ่าน Canvas, กดตั้งเป็นรูปปกได้), ลิงก์วิดีโอ, GitHub, Figma, รายละเอียด, เครื่องมือ
                                • Step 3: ระยะโปรเจกต์ (`stage`), เป้าหมายทุน (ไม่บังคับ), เชิญสมาชิกทีม
                                • Step 4: ตัวอย่างการ์ดผลงาน + เช็กลิสต์ + ปุ่ม Publish Project → พาไปหน้า `/projects/[slug]` ทันที
```

---

## รายละเอียดแต่ละ Component และ Utility

| Component / File | ไฟล์ | ตำแหน่ง / หน้าที่ |
| :--- | :--- | :--- |
| **CreateProjectPage** | `src/app/(user)/projects/create/page.tsx` | Server Component Entry ของ `/projects/create` |
| **CreateProjectLoading** | `src/app/(user)/projects/create/loading.tsx` | Skeleton Loading ตรงทรง 4-Step Wizard |
| **CreateProjectStepper** | `src/components/user/projects/CreateProjectStepper.tsx` | Stepper 4 ขั้นตอนพร้อมแถบความคืบหน้าสีน้ำเงิน `#1D6CE2` (กดย้อนกลับขั้นก่อนหน้าได้) |
| **CreateProjectPageClient** | `src/components/user/projects/CreateProjectPageClient.tsx` | ตัวคุม State ทั้ง 4 ขั้นตอน, ตรวจสิทธิ์นักศึกษายืนยันตัวตน, อัปโหลด+ย่อขนาดรูป+เลือกรูปปก และส่งข้อมูล |
| **ProjectDetailPage / Client** | `src/app/(user)/projects/[slug]/page.tsx`, `src/components/user/projects/ProjectDetailClient.tsx` | หน้าผลงานปลายทางหลังกดบันทึกและเผยแพร่ (แสดงรูปปก, แกลเลอรี, รายละเอียด, ลิงก์, แท็ก) |
| **Image Auto-Resizer** | `src/lib/image-resize.ts` | ตรวจชนิด `JPG/PNG`, ตรวจขนาด `<= 5MB`, และย่อขนาด+บีบอัดรูปอัตโนมัติด้วย HTML5 `<canvas>` (`1600×1200`, quality `0.84`) |
| **Service + Cache** | `src/services/user/project.service.ts` | `createProject`, `getProjectBySlug` (Cache 30s + `invalidateApiCache` + Mock `localStorage`) |
| **DTOs & Translations** | `src/types/user/project-create.ts`, `src/i18n/user/create-project.translations.ts` | TypeScript DTO ตรง DB `projects`/`project_media`/`funding_rounds` + คำแปล EN/TH |

---

## เช็กลิสต์ Acceptance Criteria

### Jira PS-03
- [x] **ช่องบังคับ:** ชื่อ (`title`), คำอธิบายสั้นไม่เกิน `200` ตัวอักษร (`tagline` มีตัวนับ `0/200` และดัก validation), หมวดหมู่ (`category`), พร้อมช่องคณะ (`faculty`) และชั้นปี (`academicYear`)
- [x] **เฉพาะนักศึกษาที่ยืนยันแล้วเห็นปุ่มสร้าง:** ปุ่ม `+ New Project` ในหน้า `/profile` (`ProfilePageClient.tsx`) และสิทธิ์เข้าหน้า `/projects/create` แสดงเฉพาะเมื่อ `role === "student" && Boolean(sso.verifiedAt)`
- [x] **บันทึกแล้วพาไปหน้าผลงาน:** กด `Publish Project` แล้วระบบพาไป `/projects/[slug]?created=1` แสดงผลงานที่เพิ่งสร้างทันที

### Jira PS-13
- [x] **`jpg/png` ไม่เกิน `5MB`:** ตรวจชนิดไฟล์และขนาดไฟล์ก่อนประมวลผล พร้อมแจ้ง Error ชัดเจนทั้ง EN/TH
- [x] **สูงสุด `10` รูปต่อผลงาน:** แสดงตัวนับ `X/10` และล็อกไม่ให้อัปโหลดเกิน 10 รูป
- [x] **เลือกรูปปกได้:** แต่ละรูปในการ์ดแกลเลอรีมีปุ่ม `Set as Cover` และป้าย `★ Cover`
- [x] **ย่อขนาดรูปอัตโนมัติ:** ย่อขนาดและบีบอัดรูปอัตโนมัติด้วย HTML5 Canvas (`src/lib/image-resize.ts`) พร้อมแสดงขนาดเดิม → ขนาดหลังย่อบนการ์ดทุกรูป
