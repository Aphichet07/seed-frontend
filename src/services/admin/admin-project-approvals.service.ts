import { MOCK_ADMIN_PROJECT_APPROVALS } from "@/mocks/admin/project-approvals.mock";
import type { AdminProjectApprovalsDto } from "@/types/admin/project-approvals";

/**
 * Project Approvals service (`/admin/project-approvals`).
 *
 * Mock-only for now: the backend has no admin endpoints yet. When it does,
 * call `apiRequest` here (e.g. GET /admin/projects/pending) — pages and
 * components only depend on `AdminProjectApprovalsDto`, so nothing else changes.
 */
export const adminProjectApprovalsService = {
  async getQueue(): Promise<AdminProjectApprovalsDto> {
    return MOCK_ADMIN_PROJECT_APPROVALS;
  },
};
