/**
 * Shared Authentication & Onboarding DTOs
 * Aligned with live Seeds API Swagger: https://seeds-backend.onrender.com/docs
 */

import type { UserRole } from "@/types/shared";
import type { CreatorDisciplineId } from "@/types/user/landing";
export type { UserRole } from "@/types/shared";

export type SignUpAccountRole = "STUDENT_CREATOR" | "SUPPORTER";

/** Swagger: EmailLoginDto (POST /auth/login) */
export interface LoginRequestDto {
  email: string;
  password: string;
}

/** Swagger: IdTokenLoginDto (POST /auth/google & POST /auth/university-sso) */
export interface IdTokenLoginDto {
  idToken: string;
}

/** Swagger: RegisterDto (POST /auth/register) */
export interface RegisterRequestDto {
  email: string;
  password: string;
  displayName: string;
  /** Kept for frontend onboarding flow; omitted from raw Swagger payload if backend forbids extra keys */
  role?: SignUpAccountRole;
}

export interface RegisterResponseDto {
  userId: string;
  email: string;
  role: SignUpAccountRole;
  otpSent: boolean;
  refCode: string;
  expiresInSeconds: number;
}

/** Swagger: VerifyEmailDto (POST /auth/verify-email) */
export interface VerifyEmailRequestDto {
  token: string;
}

/** Frontend OTP step wrapper (maps to token when calling /auth/verify-email) */
export interface VerifyOtpRequestDto {
  email: string;
  otp: string;
  refCode: string;
}

export interface VerifyOtpResponseDto {
  verified: boolean;
  accessToken: string;
}

/** Swagger: EmailDto (POST /auth/resend-verification) */
export interface ResendOtpRequestDto {
  email: string;
}

export interface ResendOtpResponseDto {
  otpSent: boolean;
  refCode: string;
  expiresInSeconds: number;
}

export type SupporterType =
  | "ANGEL_INVESTOR"
  | "ALUMNI"
  | "MENTOR"
  | "GENERAL_SUPPORTER";

/** Maps to PATCH /users/{id} (UpdateUserDto) */
export interface ProfileSetupRequestDto {
  role: SignUpAccountRole;
  fullName: string;
  city: string;
  // Student Creator fields
  major?: string;
  faculty?: string;
  academicYear?: string;
  university?: string;
  // Investor / Supporter fields
  supporterType?: SupporterType;
  organization?: string;
  occupation?: string;
}

export interface InterestsSelectionRequestDto {
  interests: CreatorDisciplineId[];
}

export interface AuthUserDto {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isUniversityVerified: boolean;
  avatarUrl?: string;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken?: string;
  user: AuthUserDto;
}

export interface ForgotPasswordRequestDto {
  email: string;
}
