# คู่มือโครงสร้าง Component — หน้า Profile & Edit Profile (`/profile`, `/profile/edit`)

อ้างอิงจาก:
- **Figma:** `Mockup - Profile` (node `256:142`)
- **Jira:** `PS-02` (`SCRUM-62` ทำหน้าแก้ไขโปรไฟล์, `SCRUM-64` อัปโหลดรูปโปรไฟล์)
- **Route หลัก:** `src/app/(user)/profile/page.tsx` และ `src/app/(user)/profile/edit/page.tsx`

---

## แผนผังตำแหน่งบนหน้าจอ

```text
1. [ AppNavbar ]         ← แถบเมนูแอป Sticky Apple Liquid Glass (Explore, Progress, Profile [Active] + EN/TH + เมนูมือถือ)
2. [ ProfileHeaderCard ] ← แบนเนอร์ดำ-น้ำเงิน + รูปโปรไฟล์วงกลม (กดกล้องเปลี่ยนรูปได้) + ข้อมูลนักศึกษา + การ์ดสถิติ (Total Funding / All Projects / Total Likes)
3. [ ProfileTabs ]       ← แท็บสลับส่วน: My Projects (2) | Saved / Wishlist (1) | Transactions Log | Settings [Active]
4. [ EditProfileForm ]   ← ฟอร์มแก้ไขโปรไฟล์ครบตาม AC ของ Jira PS-02:
                             • อัปโหลดรูปโปรไฟล์ (ตรวจชนิด JPG/PNG และขนาด ≤ 2MB)
                             • ข้อมูลพอร์ตโฟลิโอ (Display Name 1–100 ตัวอักษร, Bio 0–300 ตัวอักษร)
                             • ทักษะ (Skills Micro-Tag Builder + Quick Add สูงสุด 12 รายการ)
                             • ลิงก์ติดต่อ (GitHub, LinkedIn, Portfolio, Email)
                             • ข้อมูลจาก SSO (รหัสนักศึกษา, คณะ, สาขา, ปีที่จบ `graduation_year`, มหาวิทยาลัย, อีเมล @kmutt.ac.th — ล็อก Read-Only แก้ไขเองไม่ได้)
                             • ปุ่ม Discard / Save Changes + ปุ่ม Log out ด้านล่าง
```

---

## รายละเอียดแต่ละ Component

| Component | ไฟล์ | ตำแหน่งบนหน้าจอ / หน้าที่ | ใช้ซ้ำในหน้าอื่นได้มั้ย |
| :--- | :--- | :--- | :--- |
| **ProfilePage / EditProfilePage** | `src/app/(user)/profile/page.tsx`, `src/app/(user)/profile/edit/page.tsx` | Server Component Entry ของ `/profile` และ `/profile/edit` | เฉพาะหน้านี้ |
| **ProfileLoading** | `src/app/(user)/profile/loading.tsx` | Route-level Skeleton Loading ทรงตรงกับหน้า Profile ทุกส่วน | เฉพาะหน้านี้ |
| **AppNavbar** | `src/components/user/app-shell/AppNavbar.tsx` | แถบนำทางหลักของแอปสไตล์ Apple Liquid Glass (`Explore`, `Progress`, `Profile`) | ใช้ซ้ำได้ทุกหน้าในแอป |
| **ProfilePageClient** | `src/components/user/profile/ProfilePageClient.tsx` | ตัวคุม State หน้าโปรไฟล์, ซิงก์ภาษา EN/TH, โหลดข้อมูลจาก Cache/Mock และเชื่อมปุ่มเปลี่ยนรูปบน Header กับฟอร์ม | เฉพาะหน้านี้ |
| **ProfileHeaderCard** | `src/components/user/profile/ProfileHeaderCard.tsx` | แบนเนอร์ Student Creator + รูปโปรไฟล์วงกลมพร้อมปุ่มกล้อง + ข้อมูลสรุป + Bio/Skills สด + การ์ดสถิติ 3 ช่อง | ใช้ซ้ำได้ (Public Creator Profile) |
| **ProfileTabs** | `src/components/user/profile/ProfileTabs.tsx` | แถบ Tab แนวนอน (`My Projects`, `Saved / Wishlist`, `Transactions Log`, `Settings`) | เฉพาะหน้า Profile |
| **EditProfileForm** | `src/components/user/profile/EditProfileForm.tsx` | ฟอร์มแก้ไขโปรไฟล์, ตรวจไฟล์รูป (`jpg/png <= 2MB`), เพิ่ม/ลบทักษะ, ตรวจ URL ลิงก์ติดต่อ, ล็อกฟิลด์ SSO และปุ่ม Save / Log out | เฉพาะแท็บ Settings |

---

## ไฟล์ข้อมูลและการเชื่อมต่อ Backend Repo (NestJS — SCRUM-63 & SCRUM-64)

| ประเภท | ไฟล์ | หน้าที่ |
| :--- | :--- | :--- |
| **DTOs** | `src/types/user/profile.ts` | `StudentProfileDto`, `UpdateStudentProfileRequestDto` (ไม่ส่งฟิลด์ SSO), `UploadAvatarResponseDto` |
| **Mock Data** | `src/mocks/user/profile.mock.ts` | ข้อมูลนักศึกษาจำลอง `Yosapart Raul` + `SUGGESTED_SKILLS` |
| **Service + Cache** | `src/services/user/profile.service.ts` | เชื่อม `GET /users/me/profile` (Cache 30s), `PATCH /users/me/profile`, `POST /users/me/avatar` (`multipart/form-data`) พร้อมล้าง Cache อัตโนมัติเมื่ออัปเดต |
| **Translations** | `src/i18n/user/profile.translations.ts` | ข้อความและ Error Message ทั้งหมดรองรับ EN / TH |

---

## เช็กลิสต์ Acceptance Criteria (Jira PS-02)

- [x] **แก้ไขและบันทึกได้:** แก้ Display Name (1–100 ตัวอักษร), แนะนำตัว (Bio), ทักษะ (Skills), ลิงก์ติดต่อ และบันทึกได้ทันที (โหมด Mock เก็บลง `localStorage` ให้ทดสอบรีเฟรชหน้าแล้วข้อมูลยังอยู่จริง)
- [x] **รูปโปรไฟล์ `jpg/png` ไม่เกิน `2MB`:** ตรวจสอบชนิดไฟล์ (`image/jpeg`, `image/png`) และขนาดไฟล์ (`<= 2MB`) ก่อนอัปโหลด พร้อมแจ้ง Error ชัดเจนทั้ง EN/TH (กดเปลี่ยนได้ทั้งจาก Hover บนรูป Header และปุ่ม Upload Photo)
- [x] **ข้อมูลจาก SSO (รหัสนักศึกษา คณะ ปีที่จบ) แก้ไขเองไม่ได้:** แยกโซน SSO Read-Only พร้อมไอคอนแม่กุญแจ (`disabled` + `readOnly`) และไม่รวมฟิลด์เหล่านี้ใน `UpdateStudentProfileRequestDto`
