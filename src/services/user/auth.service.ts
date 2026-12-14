import { API_BASE_URL, apiRequest, USE_MOCK_DATA } from "@/lib/api-client";
import type {
  AuthResponseDto,
  ForgotPasswordRequestDto,
  LoginRequestDto,
} from "@/types/user/auth";

const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";

/**
 * Auth Service Layer
 *
 * Expected NestJS endpoints when backend is ready:
 * - POST /api/v1/auth/login
 * - GET  /api/v1/auth/google          (OAuth redirect for .ac.th / .edu or general Google)
 * - POST /api/v1/auth/forgot-password
 */
export const authService = {
  async login(payload: LoginRequestDto): Promise<AuthResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 550));

      const isUniversityEmail =
        payload.email.toLowerCase().endsWith(".ac.th") ||
        payload.email.toLowerCase().endsWith(".edu");

      const mockResponse: AuthResponseDto = {
        accessToken: "mock_jwt_access_token_seeds_dev",
        user: {
          id: "usr_yosapart_01",
          email: payload.email,
          fullName: payload.email.split("@")[0] || "SEEDs Member",
          role: isUniversityEmail ? "STUDENT_CREATOR" : "SUPPORTER",
          isUniversityVerified: isUniversityEmail,
          avatarUrl: "/assets/landing/avatar-yosapart.png",
        },
      };

      try {
        window.localStorage.setItem(
          ACCESS_TOKEN_STORAGE_KEY,
          mockResponse.accessToken
        );
      } catch {
        // Ignore storage errors
      }

      return mockResponse;
    }

    const result = await apiRequest<AuthResponseDto>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    try {
      window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, result.accessToken);
    } catch {
      // Ignore storage errors
    }

    return result;
  },

  getGoogleOAuthUrl(): string {
    return `${API_BASE_URL}/auth/google`;
  },

  async requestPasswordReset(
    payload: ForgotPasswordRequestDto
  ): Promise<{ message: string }> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return {
        message: `Mock reset link sent to ${payload.email}`,
      };
    }

    return apiRequest<{ message: string }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
