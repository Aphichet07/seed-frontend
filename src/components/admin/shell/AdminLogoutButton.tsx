import Link from "next/link";
import { AdminIcon } from "./AdminIcons";

/**
 * Red "Log out" button under the admin card. For now it only goes to the
 * login page: it does not sign out (the stored token is left alone, no
 * `authService.logout()` call). A plain link, rendered on the server.
 *
 * Look: red outline + red text; hover / focus fills solid red with white
 * text (status-error token). On the closed desktop rail only the icon shows.
 */
export function AdminLogoutButton({ label }: { label: string }) {
  return (
    <Link
      href="/login"
      title={label}
      className="flex h-9 w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--color-status-error)]/35 text-[13px] font-medium text-[var(--color-status-error)] transition-[background-color,color,border-color,transform] duration-200 hover:border-[var(--color-status-error)] hover:bg-[var(--color-status-error)] hover:text-[var(--color-primary)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-status-error)]/40 motion-reduce:transition-none lg:group-data-[sidebar=collapsed]/shell:px-0"
    >
      <AdminIcon name="logout" className="h-4 w-4 shrink-0" />
      <span className="truncate lg:group-data-[sidebar=collapsed]/shell:sr-only">{label}</span>
    </Link>
  );
}
