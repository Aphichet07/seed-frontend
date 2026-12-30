import type { Metadata } from "next";
import { SupporterProfileClient } from "@/components/user/supporter/overview/SupporterProfileClient";

export const metadata: Metadata = {
  title: "Supporter Profile | SEEDS",
  description:
    "Manage your SEEDS supporter profile, backed student projects, wishlist, and PromptPay transaction log.",
};

export default function SupporterProfilePage() {
  return <SupporterProfileClient />;
}
