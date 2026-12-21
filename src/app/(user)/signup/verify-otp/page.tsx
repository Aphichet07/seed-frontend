import type { Metadata } from "next";
import { VerifyOtpPageClient } from "@/components/user/auth/signup/VerifyOtpPageClient";

export const metadata: Metadata = {
  title: "Verify OTP — SEEDS",
  description: "Verify your identity with a 6-digit OTP sent to your email.",
};

export default function VerifyOtpPage() {
  return <VerifyOtpPageClient />;
}
