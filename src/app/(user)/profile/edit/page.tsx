import type { Metadata } from "next";
import { ProfileRoleRedirect } from "@/components/user/profile/shared/ProfileRoleRedirect";

export const metadata: Metadata = {
  title: "Edit Profile Settings | SEEDS",
  description: "Redirecting to your SEEDS profile settings.",
};

export default function EditProfilePage() {
  return <ProfileRoleRedirect tab="settings" />;
}
