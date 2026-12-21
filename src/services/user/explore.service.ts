import { apiRequest, USE_MOCK_DATA } from "@/lib/api-client";
import { EXPLORE_PAGE_MOCK_DATA } from "@/mocks/user/explore.mock";
import type { ExplorePageDataDto } from "@/types/user/explore";

/**
 * Explore Service Layer
 *
 * Expected NestJS endpoint when backend is ready (not implemented in seeds-backend yet):
 * - GET /projects/explore
 */
export const exploreService = {
  async getExplorePageData(): Promise<ExplorePageDataDto> {
    if (USE_MOCK_DATA) {
      return EXPLORE_PAGE_MOCK_DATA;
    }

    return apiRequest<ExplorePageDataDto>("/projects/explore", {
      next: { revalidate: 60 },
    });
  },
};
