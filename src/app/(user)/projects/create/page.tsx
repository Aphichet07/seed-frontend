import { Suspense } from "react";
import type { Metadata } from "next";
import { CreateProjectPageClient } from "@/components/user/profile/projects/create/CreateProjectPageClient";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";

export const metadata: Metadata = {
  title: "Create Project | SEEDS",
  description:
    "Publish your verified student project with cover photo, gallery images, prototypes, sprint plan, and funding plan on SEEDS.",
};

export default function CreateProjectPage() {
  return (
    <Suspense>
      <CreateProjectPageClient initialProfile={STUDENT_PROFILE_MOCK} />
    </Suspense>
  );
}
