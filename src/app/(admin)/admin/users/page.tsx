import type { Metadata } from "next";
import { connection } from "next/server";
import { UsersView } from "@/components/admin/users/UsersView";
import { adminUsersService } from "@/services/admin/admin-users.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Users — SEEDS Admin",
};

export default async function AdminUsersPage() {
  // Render per request so the list is never a build-time snapshot.
  await connection();
  const [data, locale] = await Promise.all([adminUsersService.getUsers(), getAdminLocale()]);
  return <UsersView data={data} locale={locale} />;
}
