import {
  apiRequest,
  invalidateApiCache,
  USE_MOCK_DATA,
} from "@/lib/api-client";
import {
  ACCESS_TOKEN_STORAGE_KEY,
  clearUserSession,
  saveUserRole,
} from "@/lib/user-session";
import type {
  AuthResponseDto,
  AuthUserDto,
  ForgotPasswordRequestDto,
  IdTokenLoginDto,
  InterestsSelectionRequestDto,
  LoginRequestDto,
  ProfileSetupRequestDto,
  RegisterRequestDto,
  RegisterResponseDto,
  ResendOtpRequestDto,
  ResendOtpResponseDto,
  VerifyOtpRequestDto,
  VerifyOtpResponseDto,
} from "@/types/user/auth";

function getStoredAccessToken(): string | undefined {
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

function saveAccessToken(token?: string) {
  if (!token) return;
  try {
    window.localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Auth & Onboarding Service Layer
 * Aligned with live Seeds API Swagger: https://seeds-backend.onrender.com/docs
 *
 * Live Backend Endpoints (from Swagger):
 * - POST /auth/login                (EmailLoginDto: { email, password })
 * - POST /auth/register             (RegisterDto: { email, password, displayName })
 * - POST /auth/google               (IdTokenLoginDto: { idToken })
 * - POST /auth/university-sso       (IdTokenLoginDto: { idToken })
 * - POST /auth/verify-email         (VerifyEmailDto: { token })
 * - POST /auth/resend-verification  (EmailDto: { email })
 * - GET  /auth/me                   (Bearer JWT)
 * - POST /auth/logout               (Bearer JWT)
 * - PATCH /users/{id}               (UpdateUserDto)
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
            ? "/assets/landing/avatar-yosapart.jpg"
            : undefined,
        },
      };

      saveAccessToken(mockResponse.accessToken);
      saveUserRole(isStudent ? "student" : "supporter");
      return mockResponse;
    }

    // Send strictly { email, password } matching Swagger EmailLoginDto
    const result = await apiRequest<AuthResponseDto>("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
      }),
    });

    saveAccessToken(result.accessToken);
    saveUserRole(
      result.user.role === "STUDENT_CREATOR" ? "student" : "supporter"
    );
    invalidateApiCache("/auth/me");
    return result;
  },

  async loginWithUniversitySso(
    payload: IdTokenLoginDto
  ): Promise<AuthResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const mockResponse: AuthResponseDto = {
        accessToken: "mock_jwt_access_token_seeds_student",
        user: {
          id: "usr_yosapart_01",
          email: "yosapart.r@mail.kmutt.ac.th",
          fullName: "Yosapart Raul",
          role: "STUDENT_CREATOR",
          isUniversityVerified: true,
          avatarUrl: "/assets/landing/avatar-yosapart.jpg",
        },
      };
      saveAccessToken(mockResponse.accessToken);
      saveUserRole("student");
      return mockResponse;
    }

    const result = await apiRequest<AuthResponseDto>("/auth/university-sso", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    saveAccessToken(result.accessToken);
    saveUserRole("student");
    invalidateApiCache("/auth/me");
    return result;
  },

  async loginWithGoogle(payload: IdTokenLoginDto): Promise<AuthResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const mockResponse: AuthResponseDto = {
        accessToken: "mock_jwt_access_token_seeds_supporter",
        user: {
          id: "usr_supporter_01",
          email: "supporter@gmail.com",
          fullName: "SEEDs Supporter",
          role: "SUPPORTER",
          isUniversityVerified: false,
        },
      };
      saveAccessToken(mockResponse.accessToken);
      saveUserRole("supporter");
      return mockResponse;
    }

    const result = await apiRequest<AuthResponseDto>("/auth/google", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    saveAccessToken(result.accessToken);
    saveUserRole("supporter");
    invalidateApiCache("/auth/me");
    return result;
  },

  async register(payload: RegisterRequestDto): Promise<RegisterResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return {
        userId: `usr_new_${Date.now()}`,
        email: payload.email,
        role: payload.role ?? "STUDENT_CREATOR",
        otpSent: true,
        refCode: String(Math.floor(100000 + Math.random() * 900000)),
        expiresInSeconds: 300,
      };
    }

    // Send strictly { email, password, displayName } matching Swagger RegisterDto
    return apiRequest<RegisterResponseDto>("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
        displayName: payload.displayName,
      }),
    });
  },

  async verifyOtp(payload: VerifyOtpRequestDto): Promise<VerifyOtpResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const mockToken = "mock_jwt_verified_onboarding_token";
      saveAccessToken(mockToken);
      return {
        verified: true,
        accessToken: mockToken,
      };
    }

    // Maps to Swagger POST /auth/verify-email ({ token })
    const result = await apiRequest<VerifyOtpResponseDto>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token: payload.otp }),
    });

    saveAccessToken(result.accessToken);
    return result;
  },

  async resendOtp(payload: ResendOtpRequestDto): Promise<ResendOtpResponseDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return {
        otpSent: true,
        refCode: String(Math.floor(100000 + Math.random() * 900000)),
        expiresInSeconds: 300,
      };
    }

    return apiRequest<ResendOtpResponseDto>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email: payload.email }),
    });
  },

  async getCurrentUser(): Promise<AuthUserDto | null> {
    const token = getStoredAccessToken();
    if (!token || USE_MOCK_DATA) return null;

    return apiRequest<AuthUserDto>("/auth/me", {
      method: "GET",
      accessToken: token,
      cacheTtlMs: 30_000,
    });
  },

  async logout(): Promise<void> {
    const token = getStoredAccessToken();
    invalidateApiCache();
    clearUserSession();

    if (!USE_MOCK_DATA && token) {
      await apiRequest<void>("/auth/logout", {
        method: "POST",
        accessToken: token,
      });
    }
  },

  async completeProfileSetup(
    payload: ProfileSetupRequestDto,
    userId?: string
  ): Promise<{ saved: boolean }> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return { saved: true };
    }

    const targetPath = userId ? `/users/${userId}` : "/users/me";
    const result = await apiRequest<{ saved: boolean }>(targetPath, {
      method: "PATCH",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify(payload),
    });
    invalidateApiCache("/auth/me");
    return result;
  },

  async saveInterests(
    payload: InterestsSelectionRequestDto
  ): Promise<{ saved: boolean }> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return { saved: true };
    }

    const result = await apiRequest<{ saved: boolean }>("/users/me/interests", {
      method: "PUT",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify(payload),
    });
    invalidateApiCache("/auth/me");
    return result;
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
