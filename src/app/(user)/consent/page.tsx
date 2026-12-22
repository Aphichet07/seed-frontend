import { Suspense } from "react";
import type { Metadata } from "next";
import { PdpaConsentPageClient } from "@/components/user/auth/consent/PdpaConsentPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy & Consent (PDPA) | SEEDS",
  description:
    "Review and accept the SEEDS Privacy Policy (PDPA B.E. 2562) and Terms of Service before using the platform for the first time.",
};

export default function PdpaConsentPage() {
  return (
    <Suspense>
      <PdpaConsentPageClient />
    </Suspense>
  );
}
