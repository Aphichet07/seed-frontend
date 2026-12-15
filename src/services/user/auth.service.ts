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
 * - GET  /api/v1/auth/microsoft       (Microsoft 365 SSO shortcut for Students)
 * - GET  /api/v1/auth/google          (Google Email shortcut for Investors / Supporters)
 * - POST /api/v1/auth/login           (Email + Password login for both roles)
 * - POST /api/v1/auth/forgot-password
 */
export const authService = {
  async login(
    payload: LoginRequestDto,
    channel: "student" | "supporter" = "supporter"
  ): Promise<AuthResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 550));

      const isStudent = channel === "student";
      const mockResponse: AuthResponseDto = {
        accessToken: isStudent
          ? "mock_jwt_access_token_seeds_student"
          : "mock_jwt_access_token_seeds_supporter",
        user: {
          id: isStudent ? "usr_yosapart_01" : "usr_supporter_01",
          email: payload.email,
          fullName: payload.email.split("@")[0] || "SEEDs Member",
          role: isStudent ? "STUDENT_CREATOR" : "SUPPORTER",
          isUniversityVerified: isStudent,
          avatarUrl: isStudent
            ? "/assets/landing/avatar-yosapart.png"
            : undefined,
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
      body: JSON.stringify({ ...payload, channel }),
    });

    try {
      window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, result.accessToken);
    } catch {
      // Ignore storage errors
    }

    return result;
  },

  getMicrosoftOAuthUrl(): string {
    return `${API_BASE_URL}/auth/microsoft`;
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
