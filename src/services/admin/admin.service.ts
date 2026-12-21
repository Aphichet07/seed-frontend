import { apiRequest, USE_MOCK_DATA } from "@/lib/api-client";
import type { AdminProjectReviewItemDto } from "@/types/admin/admin";

/**
 * Admin Service Layer (starter template for Admin Frontend teammate).
 *
 * Expected NestJS endpoints:
 * - GET   /api/v1/admin/projects/pending
 * - PATCH /api/v1/admin/projects/:id/status
 */
export const adminService = {
  async getPendingProjects(): Promise<AdminProjectReviewItemDto[]> {
    if (USE_MOCK_DATA) {
      return [];
    }

    return apiRequest<AdminProjectReviewItemDto[]>("/admin/projects/pending", {
      cacheTtlMs: 15_000,
    });
  },
};
