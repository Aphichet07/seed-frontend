import {
  apiRequest,
  invalidateApiCache,
  USE_MOCK_DATA,
} from "@/lib/api-client";
import type {
  AcceptPdpaConsentRequestDto,
  PdpaConsentRecordDto,
} from "@/types/user/consent";

export const CURRENT_PDPA_POLICY_VERSION = "1.0.0";

const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";
const MOCK_CONSENT_STORAGE_KEY = "seeds_pdpa_consent_v1";

let cachedConsent: PdpaConsentRecordDto | null | undefined = undefined;

function getStoredAccessToken(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

function readMockConsent(): PdpaConsentRecordDto | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(MOCK_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PdpaConsentRecordDto;
  } catch {
    return null;
  }
}

function writeMockConsent(record: PdpaConsentRecordDto | null) {
  if (typeof window === "undefined") return;
  try {
    if (!record) {
      window.localStorage.removeItem(MOCK_CONSENT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(
        MOCK_CONSENT_STORAGE_KEY,
        JSON.stringify(record)
      );
    }
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * PDPA Consent Service Layer (Jira PS-15).
 *
 * Expected NestJS endpoints:
 * - GET  /users/me/consent   (fetches latest consent log for current user)
 * - POST /users/me/consent   (records policy acceptance + server timestamp)
 */
export const consentService = {
  /**
   * Synchronous helper for client-side login/signup redirects in mock mode.
   */
  hasAcceptedCurrentPolicySync(): boolean {
    const record = cachedConsent !== undefined ? cachedConsent : readMockConsent();
    return Boolean(
      record &&
        record.acceptedPrivacyPolicy &&
        record.acceptedTermsOfService &&
        record.policyVersion === CURRENT_PDPA_POLICY_VERSION &&
        record.acceptedAt
    );
  },

  async getConsentRecord(): Promise<PdpaConsentRecordDto | null> {
    if (cachedConsent !== undefined) {
      return cachedConsent;
    }

    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 260));
      const stored = readMockConsent();
      cachedConsent = stored;
      return stored;
    }

    try {
      const record = await apiRequest<PdpaConsentRecordDto | null>(
        "/users/me/consent",
        {
          method: "GET",
          accessToken: getStoredAccessToken(),
          cacheTtlMs: 60_000,
        }
      );
      cachedConsent = record;
      return record;
    } catch {
      return null;
    }
  },

  async acceptPolicy(
    payload: AcceptPdpaConsentRequestDto
  ): Promise<PdpaConsentRecordDto> {
    const acceptedAt = new Date().toISOString();

    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      const record: PdpaConsentRecordDto = {
        ...payload,
        acceptedAt,
      };
      writeMockConsent(record);
      cachedConsent = record;
      return record;
    }

    const saved = await apiRequest<PdpaConsentRecordDto>("/users/me/consent", {
      method: "POST",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify({
        ...payload,
        acceptedAt,
      }),
    });
    cachedConsent = saved;
    invalidateApiCache("/users/me");
    return saved;
  },

  /** Clears locally stored mock consent so first-time onboarding can be QA tested again. */
  resetMockConsent() {
    cachedConsent = null;
    writeMockConsent(null);
  },
};
