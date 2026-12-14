/**
 * Shared types used by BOTH User Frontend and Admin Frontend.
 * Aligned with the separate NestJS backend repo.
 */

export type SupportedLocale = "EN" | "TH";

export type UserRole = "STUDENT_CREATOR" | "SUPPORTER" | "PROFESSOR" | "ADMIN";

/**
 * Standard NestJS response envelope convention.
 */
export interface NestApiResponse<T> {
  statusCode: number;
  message?: string;
  data: T;
}
