import type { SupportedLocale } from "@/types/shared";

/**
 * PDPA Consent Record (Jira PS-15).
 * Records policy version and exact ISO-8601 timestamp when the user accepted.
 */
export interface PdpaConsentRecordDto {
  policyVersion: string;
  acceptedPrivacyPolicy: boolean;
  acceptedTermsOfService: boolean;
  acceptedMarketingUpdates: boolean;
  /** ISO-8601 timestamp recorded upon acceptance (PS-15 AC) */
  acceptedAt: string;
  locale: SupportedLocale;
}

export interface AcceptPdpaConsentRequestDto {
  policyVersion: string;
  acceptedPrivacyPolicy: boolean;
  acceptedTermsOfService: boolean;
  acceptedMarketingUpdates: boolean;
  locale: SupportedLocale;
}
