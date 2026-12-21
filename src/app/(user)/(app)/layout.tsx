import { AppNavbar } from "@/components/user/app-shell/AppNavbar";
import { LocaleProvider } from "@/components/user/app-shell/LocaleProvider";

/**
 * Shared shell for signed-in pages (Explore / Progress / Profile).
 */
export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LocaleProvider>
      <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)]">
        <AppNavbar />
        {children}
      </div>
    </LocaleProvider>
  );
}
