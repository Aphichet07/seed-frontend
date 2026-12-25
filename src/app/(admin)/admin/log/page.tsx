import type { Metadata } from "next";
import { connection } from "next/server";
import { LogsView } from "@/components/admin/log";
import { getAdminLocale } from "@/services/admin/admin-locale.server";
import { adminLogsService } from "@/services/admin/admin-logs.service";

export const metadata: Metadata = {
  title: "Moderation Log — SEEDS Admin",
};

export default async function AdminLogsPage() {
  // Render per request so the log is never a build-time snapshot.
  await connection();
  const [log, locale] = await Promise.all([adminLogsService.getLog(), getAdminLocale()]);
  return <LogsView log={log} locale={locale} />;
}
