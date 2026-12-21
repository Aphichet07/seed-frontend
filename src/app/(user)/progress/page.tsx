import type { Metadata } from "next";
import { ProgressPageClient } from "@/components/user/progress/ProgressPageClient";

export const metadata: Metadata = {
  title: "Progress — SEEDS",
};

export default function ProgressPage() {
  return <ProgressPageClient />;
}
