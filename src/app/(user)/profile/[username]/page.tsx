import type { Metadata } from "next";
import { PublicStudentProfileClient } from "@/components/user/student/public/PublicStudentProfileClient";

interface PublicProfilePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: PublicProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const formattedName = decodeURIComponent(username)
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");

  return {
    title: `${formattedName} — Student Portfolio | SEEDS`,
    description: `Explore verified KMUTT student projects and portfolio milestones by ${formattedName} on SEEDS.`,
  };
}

export default async function PublicStudentProfilePage({
  params,
}: PublicProfilePageProps) {
  const { username } = await params;
  return <PublicStudentProfileClient username={username} />;
}
