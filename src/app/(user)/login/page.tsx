import type { Metadata } from "next";
import { LoginPageClient } from "@/components/user/auth/signin/LoginPageClient";

export const metadata: Metadata = {
  title: "Log In — SEEDS",
  description:
    "Log in to your SEEDS account using your university Google account (.ac.th / .edu) or email.",
};

export default function LoginPage() {
  return <LoginPageClient />;
}
