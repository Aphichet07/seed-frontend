import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectDetailClient } from "@/components/user/profile/projects/detail/ProjectDetailClient";

export const metadata: Metadata = {
  title: "Student Project | SEEDS",
  description: "Explore verified student project details and gallery on SEEDS.",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense fallback={null}>
      <ProjectDetailClient slug={slug} />
    </Suspense>
  );
}
