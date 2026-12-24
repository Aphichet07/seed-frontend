import { MOCK_ADMIN_FUNDING_REQUESTS } from "@/mocks/admin/funding-requests.mock";
import type { AdminFundingRequestsDto } from "@/types/admin/funding-requests";

/**
 * Funding Requests service (`/admin/funding-requests`).
 *
 * Mock-only for now: the backend has no admin endpoints yet. Later:
 * GET /admin/funding-requests, PATCH /admin/funding-requests/:id (publish / reject).
 * Pages and components only depend on `AdminFundingRequestsDto`.
 */
export const adminFundingRequestsService = {
  async getQueue(): Promise<AdminFundingRequestsDto> {
    return MOCK_ADMIN_FUNDING_REQUESTS;
  },
};
