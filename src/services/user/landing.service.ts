import { apiRequest, USE_MOCK_DATA } from "@/lib/api-client";
import { LANDING_PAGE_MOCK_DATA } from "@/mocks/user/landing.mock";
import type {
  CreatorDisciplineId,
  LandingPageDataDto,
  ShowcasePortfolioDto,
} from "@/types/user/landing";

/**
 * Landing Page Service Layer
 *
 * Expected NestJS endpoints when backend is ready:
 * - GET /api/v1/landing
 * - GET /api/v1/landing/showcase/:disciplineId
 */
export const landingService = {
  async getLandingPageData(): Promise<LandingPageDataDto> {
    if (USE_MOCK_DATA) {
      return LANDING_PAGE_MOCK_DATA;
    }

    return apiRequest<LandingPageDataDto>("/landing", {
      cacheTtlMs: 60_000,
      next: { revalidate: 60 },
    });
  },

  async getShowcaseByDiscipline(
    disciplineId: CreatorDisciplineId
  ): Promise<ShowcasePortfolioDto> {
    if (USE_MOCK_DATA) {
      return LANDING_PAGE_MOCK_DATA.showcasePortfolios[disciplineId];
    }

    return apiRequest<ShowcasePortfolioDto>(
      `/landing/showcase/${disciplineId}`,
      {
        cacheTtlMs: 60_000,
        next: { revalidate: 60 },
      }
    );
  },
};
