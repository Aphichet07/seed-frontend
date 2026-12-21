import type { Metadata } from "next";
import { ProfileSetupPageClient } from "@/components/user/auth/signup/ProfileSetupPageClient";

export const metadata: Metadata = {
  title: "Profile Setup — SEEDS",
  description: "Complete your university creator or supporter profile on SEEDS.",
};

export default function ProfileSetupPage() {
  return <ProfileSetupPageClient />;
}
