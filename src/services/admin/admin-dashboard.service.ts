import {
  MOCK_ADMIN_DASHBOARD_OVERVIEW,
  MOCK_ADMIN_PROFILE,
} from "@/mocks/admin/dashboard.mock";
import type {
  AdminDashboardOverviewDto,
  AdminProfileDto,
} from "@/types/admin/dashboard";

/**
 * Admin Dashboard service (`/admin`).
 *
 * Mock-only for now: the backend (seeds-backend) has no admin endpoints yet.
 * When they exist, switch on `USE_MOCK_DATA` and call `apiRequest` like
 * `admin.service.ts` does, e.g. GET /admin/dashboard/overview.
 */
export const adminDashboardService = {
  async getOverview(): Promise<AdminDashboardOverviewDto> {
    return MOCK_ADMIN_DASHBOARD_OVERVIEW;
  },

  /** Backend `GET /auth/me` does not expose `is_admin` / admin title yet. */
  async getCurrentAdmin(): Promise<AdminProfileDto> {
    return MOCK_ADMIN_PROFILE;
  },
};
