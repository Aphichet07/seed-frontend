import type { Metadata } from "next";
import { connection } from "next/server";
import { ProjectApprovalsView } from "@/components/admin/project-approvals/ProjectApprovalsView";
import { adminProjectApprovalsService } from "@/services/admin/admin-project-approvals.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Project Approvals — SEEDS Admin",
};

export default async function AdminProjectApprovalsPage() {
  // Render per request: the queue changes constantly, so it must never be
  // frozen into a build-time snapshot once the service calls the backend.
  await connection();
  const [queue, locale] = await Promise.all([
    adminProjectApprovalsService.getQueue(),
    getAdminLocale(),
  ]);
  return <ProjectApprovalsView queue={queue} locale={locale} />;
}
