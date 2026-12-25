import type { Metadata } from "next";
import { connection } from "next/server";
import { ProjectApprovalsView } from "@/components/admin/project-approvals";
import { adminProjectApprovalsService } from "@/services/admin/admin-project-approvals.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Project Approvals — SEEDS Admin",
};

export default async function AdminProjectApprovalsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Render per request: the queue changes constantly, so it must never be
  // frozen into a build-time snapshot once the service calls the backend.
  await connection();
  const [queue, locale] = await Promise.all([
    adminProjectApprovalsService.getQueue(),
    getAdminLocale(),
  ]);
  // `?id=<projectPublicId>` (from the Overview's Review buttons) opens that review directly.
  const { id } = await searchParams;
  return (
    <ProjectApprovalsView
      queue={queue}
      locale={locale}
      initialId={typeof id === "string" ? id : null}
    />
  );
}
