# PDPA Privacy Policy & First-Time Consent Page Guide (PS-15)

คู่มือตำแหน่งไฟล์และส่วนประกอบของหน้า **PDPA Consent (`/consent`)** สำหรับการอ่านและยอมรับนโยบายความเป็นส่วนตัวตอนเข้าใช้งานระบบครั้งแรก

## Route & Files
- **Route:** [`src/app/(user)/consent/page.tsx`](../../../src/app/(user)/consent/page.tsx) — URL `/consent` (รองรับ query `?next=/explore`)
- **Skeleton Loading:** [`src/app/(user)/consent/loading.tsx`](../../../src/app/(user)/consent/loading.tsx) — โครง Skeleton 2 คอลัมน์แบบ Responsive
- **Main UI Component:** [`src/components/user/auth/consent/PdpaConsentPageClient.tsx`](../../../src/components/user/auth/consent/PdpaConsentPageClient.tsx)
- **Service & Cache:** [`src/services/user/consent.service.ts`](../../../src/services/user/consent.service.ts)
- **Types:** [`src/types/user/consent.ts`](../../../src/types/user/consent.ts)
- **Mock Policy & EN/TH Copy:** [`src/i18n/user/consent.translations.ts`](../../../src/i18n/user/consent.translations.ts)

## Flow การทำงาน (ตาม Jira PS-15)
1. **แสดงเฉพาะตอนสมัครสมาชิกครั้งแรก (Sign Up เท่านั้น):**
   - หลังจบ Sign Up ([`InterestsForm.tsx`](../../../src/components/user/auth/signup/InterestsForm.tsx)) ระบบจะเช็ก `consentService.hasAcceptedCurrentPolicySync()`
   - ถ้ายังไม่เคยยอมรับเวอร์ชันปัจจุบัน (`1.0.0`) จะพาไป `/consent?next=/explore` ทันที
   - ส่วนการล็อกอิน ([`LoginForm.tsx`](../../../src/components/user/auth/signin/LoginForm.tsx)) จะข้ามไป `/explore` โดยตรง (เพราะบัญชีที่สมัครแล้วผ่านขั้นตอนยินยอมตอนสมัครไปแล้ว)
2. **บันทึกวันเวลาที่ยอมรับ (`acceptedAt`):**
   - เมื่อผู้ใช้ติ๊กยอมรับทั้ง 2 ช่องบังคับ (**Privacy Policy PDPA** + **Terms of Service**) และกด **Accept & Continue** ระบบจะบันทึก `acceptedAt` (ISO-8601 timestamp) + `policyVersion` ลง `localStorage` (โหมด Mock) หรือ `POST /users/me/consent` (โหมด Live)
   - ช่องรับข่าวสาร (Marketing) แยกเป็น **Optional** ตาม พ.ร.บ. PDPA พ.ศ. 2562
3. **ทดสอบซ้ำในโหมด Mock:**
   - หากเปิด `/consent` ซ้ำหลังจากยอมรับไปแล้ว หน้าจอจะแสดง **Consent Receipt** (วันเวลาที่ยอมรับ + เวอร์ชัน) พร้อมปุ่ม **Reset mock consent** ให้ทดสอบโหมดผู้ใช้ใหม่ได้ทันที
