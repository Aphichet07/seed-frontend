import {
  API_BASE_URL,
  ApiClientError,
  apiRequest,
  invalidateApiCache,
  USE_MOCK_DATA,
} from "@/lib/api-client";
import { STUDENT_PROFILE_MOCK } from "@/mocks/user/profile.mock";
import type {
  StudentProfileDto,
  UpdateStudentProfileRequestDto,
  UploadAvatarResponseDto,
} from "@/types/user/profile";

const ACCESS_TOKEN_STORAGE_KEY = "seeds_access_token";
const MOCK_PROFILE_STORAGE_KEY = "seeds_mock_student_profile_v2";

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024; // 2MB (PS-02 AC)
export const AVATAR_ALLOWED_TYPES = ["image/jpeg", "image/png"] as const;

function getStoredAccessToken(): string | undefined {
  try {
    return window.localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

function readMockProfile(): StudentProfileDto {
  if (typeof window === "undefined") return STUDENT_PROFILE_MOCK;
  try {
    const raw = window.localStorage.getItem(MOCK_PROFILE_STORAGE_KEY);
    if (!raw) return STUDENT_PROFILE_MOCK;
    const parsed = JSON.parse(raw) as Partial<StudentProfileDto>;
    return {
      ...STUDENT_PROFILE_MOCK,
      ...parsed,
      contactLinks: {
        ...STUDENT_PROFILE_MOCK.contactLinks,
        ...(parsed.contactLinks ?? {}),
      },
      // Always enforce SSO fields from verified institutional source
      sso: STUDENT_PROFILE_MOCK.sso,
      stats: STUDENT_PROFILE_MOCK.stats,
    };
  } catch {
    return STUDENT_PROFILE_MOCK;
  }
}

function writeMockProfile(profile: StudentProfileDto) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      MOCK_PROFILE_STORAGE_KEY,
      JSON.stringify(profile)
    );
  } catch {
    // Ignore storage quota errors (e.g. large base64 data URL)
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });
}

/**
 * Student Profile & Edit Profile Service Layer (PS-02 / SCRUM-62, 63, 64).
 *
 * Expected NestJS endpoints when Backend team finishes SCRUM-63 & SCRUM-64:
 * - GET   /users/me/profile  (Bearer JWT, cached 30s)
 * - PATCH /users/me/profile  (UpdateStudentProfileRequestDto — rejects SSO fields)
 * - POST  /users/me/avatar   (multipart/form-data: field "file", jpg/png <= 2MB)
 */
export const profileService = {
  async getMyProfile(): Promise<StudentProfileDto> {
    if (USE_MOCK_DATA) {
      return readMockProfile();
    }

    return apiRequest<StudentProfileDto>("/users/me/profile", {
      method: "GET",
      accessToken: getStoredAccessToken(),
      cacheTtlMs: 30_000,
    });
  },

  async updateMyProfile(
    payload: UpdateStudentProfileRequestDto
  ): Promise<StudentProfileDto> {
    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const current = readMockProfile();
      const updated: StudentProfileDto = {
        ...current,
        displayName: payload.displayName,
        bio: payload.bio,
        bannerColor: payload.bannerColor ?? current.bannerColor ?? "#1D6CE2",
        skills: payload.skills,
        contactLinks: payload.contactLinks,
      };
      writeMockProfile(updated);
      return updated;
    }

    const updated = await apiRequest<StudentProfileDto>("/users/me/profile", {
      method: "PATCH",
      accessToken: getStoredAccessToken(),
      body: JSON.stringify(payload),
    });

    invalidateApiCache("/users/me");
    invalidateApiCache("/auth/me");
    return updated;
  },

  async uploadAvatar(file: File): Promise<UploadAvatarResponseDto> {
    if (
      !AVATAR_ALLOWED_TYPES.includes(
        file.type as (typeof AVATAR_ALLOWED_TYPES)[number]
      )
    ) {
      throw new ApiClientError(400, "INVALID_FILE_TYPE");
    }

    if (file.size > AVATAR_MAX_BYTES) {
      throw new ApiClientError(400, "FILE_TOO_LARGE");
    }

    if (USE_MOCK_DATA) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      const dataUrl = await fileToDataUrl(file);
      const current = readMockProfile();
      writeMockProfile({ ...current, avatarUrl: dataUrl });
      return { avatarUrl: dataUrl };
    }

    const formData = new FormData();
    formData.append("file", file);

    const token = getStoredAccessToken();
    const response = await fetch(`${API_BASE_URL}/users/me/avatar`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      body: formData,
    });

    if (!response.ok) {
      throw new ApiClientError(
        response.status,
        `Avatar upload failed (${response.status})`
      );
    }

    const json = await response.json();
    const result = (json?.data ?? json) as UploadAvatarResponseDto;
    invalidateApiCache("/users/me");
    invalidateApiCache("/auth/me");
    return result;
  },
};
