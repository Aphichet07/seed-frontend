/**
 * Shared Authentication DTOs aligned with NestJS AuthModule contracts.
 */

export type UserRole = "STUDENT_CREATOR" | "SUPPORTER" | "PROFESSOR" | "ADMIN";

export interface LoginRequestDto {
  email: string;
  password: string;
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
