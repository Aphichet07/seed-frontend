import type { Metadata } from "next";
import { connection } from "next/server";
import { FundingRequestsView } from "@/components/admin/funding-requests";
import { adminFundingRequestsService } from "@/services/admin/admin-funding-requests.service";
import { getAdminLocale } from "@/services/admin/admin-locale.server";

export const metadata: Metadata = {
  title: "Funding Requests — SEEDS Admin",
};

export default async function AdminFundingRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Render per request so the queue is never a build-time snapshot.
  await connection();
  const [queue, locale] = await Promise.all([
    adminFundingRequestsService.getQueue(),
    getAdminLocale(),
  ]);
  // `?id=<projectPublicId>` (from the Overview's Review buttons) opens that review directly.
  const { id } = await searchParams;
  return (
    <FundingRequestsView
      queue={queue}
      locale={locale}
      initialId={typeof id === "string" ? id : null}
    />
  );
}
