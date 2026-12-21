import Link from "next/link";

/**
 * Starter workspace placeholder for the Admin Frontend teammate.
 * Replace this component with the Admin Dashboard UI from Figma (node 423:40).
 */
export function AdminPlaceholderShell() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-[560px] rounded-[24px] border border-[var(--color-border-subtle)] bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[var(--color-action)]/10 px-3 py-1 text-[12px] font-medium text-[var(--color-action)]">
          Admin Workspace Ready
        </span>
        <h1 className="mt-4 text-[26px] font-medium text-[var(--color-secondary)]">
          SEEDS Admin Frontend
        </h1>
        <p className="mt-2 text-[14px] text-[var(--color-text-muted)] leading-relaxed">
          พื้นที่นี้แยกไว้เฉพาะฝั่ง Admin เพื่อไม่ให้ชนกับฝั่ง User
          สามารถพัฒนาหน้าแอดมินต่อได้ในโฟลเดอร์{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[12px] text-black">
            src/app/(admin)/admin/
          </code>{" "}
          และ{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[12px] text-black">
            src/components/admin/
          </code>
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors"
          >
            กลับหน้า Landing
          </Link>
        </div>
      </div>
    </main>
  );
}
