import type { Metadata } from "next";
import { ProfilePageClient } from "@/components/user/profile/overview/ProfilePageClient";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";

export const metadata: Metadata = {
  title: "Profile & Edit Settings | SEEDS",
  description:
    "Manage your verified university student portfolio, bio, skills, profile photo, and contact links on SEEDS.",
};

export default function ProfilePage() {
  return (
    <ProfilePageClient
      initialProfile={STUDENT_PROFILE_MOCK}
      initialTab="my-projects"
    />
  );
}
