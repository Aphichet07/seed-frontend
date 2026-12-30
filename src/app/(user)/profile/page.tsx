import type { Metadata } from "next";
import { ProfileRoleRedirect } from "@/components/user/profile/shared/ProfileRoleRedirect";

export const metadata: Metadata = {
  title: "Profile | SEEDS",
  description: "Redirecting to your SEEDS Student or Supporter profile.",
};

export default function ProfilePage() {
  return <ProfileRoleRedirect />;
}
