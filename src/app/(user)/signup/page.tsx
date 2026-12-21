import type { Metadata } from "next";
import { SignUpPageClient } from "@/components/user/auth/signup/SignUpPageClient";

export const metadata: Metadata = {
  title: "Sign Up — SEEDS",
  description:
    "Create your SEEDS account as a verified student creator (@kmutt.ac.th) or supporter/investor.",
};

export default function SignUpPage() {
  return <SignUpPageClient />;
}
