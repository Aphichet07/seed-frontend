import { MOCK_ADMIN_USERS } from "@/mocks/admin/users.mock";
import type { AdminUsersDto } from "@/types/admin/users";

/**
 * Users & Verification service (`/admin/users`).
 *
 * Mock-only for now: the backend has no admin endpoints yet. Later:
 * GET /admin/users, PATCH /admin/users/:id/status (suspend / reactivate).
 * Pages and components only depend on `AdminUsersDto`.
 */
export const adminUsersService = {
  async getUsers(): Promise<AdminUsersDto> {
    return MOCK_ADMIN_USERS;
  },
};
