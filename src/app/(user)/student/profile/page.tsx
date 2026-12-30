import type { Metadata } from "next";
import { StudentProfileClient } from "@/components/user/student/overview/StudentProfileClient";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";

export const metadata: Metadata = {
  title: "Student Profile | SEEDS",
  description:
    "Manage your verified university student portfolio, projects, bio, skills, profile photo, and contact links on SEEDS.",
};

export default function StudentProfilePage() {
  return (
    <StudentProfileClient
      initialProfile={STUDENT_PROFILE_MOCK}
      initialTab="my-projects"
    />
  );
}
