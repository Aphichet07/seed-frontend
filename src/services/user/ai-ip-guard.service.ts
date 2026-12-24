import { apiRequest, USE_MOCK_DATA } from "@/lib/api-client";
import {
  analyzeIpProtectionRisks,
  type IpRiskAnalysisResult,
} from "@/lib/ip-risk-detector";
import type { SupportedLocale } from "@/types/shared";

export interface IpGuardRequestDto {
  text: string;
  locale: SupportedLocale;
}

const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";

function getStoredAccessToken(): string | undefined {
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

/**
 * Plug-and-play AI IP-Guard Service.
 *
 * Backend Integration Contract (1 single endpoint):
 * - Method & Path: `POST /ai/ip-guard`
 * - Request Body:  `{ "text": string, "locale": "EN" | "TH" }`
 * - Response Body: `{
 *     "riskLevel": "safe" | "low" | "medium" | "high",
 *     "findings": [{ "id", "severity", "title", "matchedHint", "suggestion" }],
 *     "rewrittenSafeText": string | null
 *   }`
 *
 * When `NEXT_PUBLIC_USE_MOCK_DATA=false`, this automatically calls the backend
 * endpoint with zero UI changes required.
 */
export const aiIpGuardService = {
  async analyzeDescription(
    payload: IpGuardRequestDto
  ): Promise<IpRiskAnalysisResult> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return analyzeIpProtectionRisks(payload.text, payload.locale);
    }

    return apiRequest<IpRiskAnalysisResult>("/ai/ip-guard", {
      method: "POST",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify(payload),
    });
  },
};
