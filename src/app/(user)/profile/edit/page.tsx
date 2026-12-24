import type { Metadata } from "next";
import { ProfilePageClient } from "@/components/user/profile/overview/ProfilePageClient";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";

export const metadata: Metadata = {
  title: "Edit Profile | SEEDS",
  description:
    "Edit your student creator profile photo, display name, bio, skills, and portfolio contact links.",
};

export default function EditProfilePage() {
  return (
    <ProfilePageClient
      initialProfile={STUDENT_PROFILE_MOCK}
      initialTab="settings"
    />
  );
}
