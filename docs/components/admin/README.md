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
