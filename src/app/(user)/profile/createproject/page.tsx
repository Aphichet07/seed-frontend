import type { Metadata } from "next";
import { CreateProjectPageClient } from "@/components/user/profile/createproject/CreateProjectPageClient";

export const metadata: Metadata = {
  title: "Create Project — SEEDS",
  description:
    "Create a new student project on SEEDS: banner, details, team & funding plan.",
};

export default function CreateProjectPage() {
  return <CreateProjectPageClient />;
}
