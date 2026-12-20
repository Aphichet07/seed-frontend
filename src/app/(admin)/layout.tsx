import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard — SEEDS",
  description: "SEEDS Admin & Verification Management Workspace",
};

/**
 * Dedicated Layout for the Admin Frontend team.
 * Add Admin Sidebar / Topbar / Auth Guard here without affecting the User side.
 */
export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen w-full bg-[#f8f9fb] text-[var(--color-secondary)]">
      {children}
    </div>
  );
}
