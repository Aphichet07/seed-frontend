import { MOCK_ADMIN_MODERATION_LOG } from "@/mocks/admin/logs.mock";
import type { AdminModerationLogDto } from "@/types/admin/dashboard";

/**
 * Moderation log service (`/admin/log`).
 *
 * Mock-only for now: the backend (seeds-backend) has no audit/moderation log
 * table or admin endpoint yet (e.g. GET /admin/moderation-log).
 */
export const adminLogsService = {
  async getLog(): Promise<AdminModerationLogDto> {
    return MOCK_ADMIN_MODERATION_LOG;
  },
};
