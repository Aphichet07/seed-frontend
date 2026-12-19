import type { Metadata } from "next";
import { InterestsPageClient } from "@/components/user/auth/signup/InterestsPageClient";

export const metadata: Metadata = {
  title: "Select Interests — SEEDS",
  description:
    "Select your favorite categories and topics to personalize your SEEDS Explore feed.",
};

export default function InterestsPage() {
  return <InterestsPageClient />;
}
