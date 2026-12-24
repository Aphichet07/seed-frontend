import type { AdminUserDto } from "@/types/admin/users";
import type { AdminStatusTone } from "../AdminStatusBadge";

/** Length of a bachelor programme, used to turn a graduation year into a year of study. */
const PROGRAMME_YEARS = 4;
/** Thai academic years start in August (month index 7). */
const ACADEMIC_YEAR_START_MONTH = 7;

/**
 * `student_profiles.graduation_year` → year of study at `nowIso`
 * (e.g. graduating 2027, seen in Dec 2026 → Year 4).
 * Assumes a 4-year programme; null when unknown or already graduated.
 */
export function yearOfStudy(graduationYear: number | null, nowIso: string): number | null {
  if (graduationYear === null) return null;
  const now = new Date(nowIso);
  const academicYear =
    now.getUTCMonth() >= ACADEMIC_YEAR_START_MONTH ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  const year = PROGRAMME_YEARS - (graduationYear - (academicYear + 1));
  return year >= 1 ? year : null;
}

/**
 * The account as it looks after a suspend / reactivate on this page (mock):
 * suspending now stamps `suspendedAt` with the snapshot time.
 */
export function userWithStatus(user: AdminUserDto, suspended: boolean, nowIso: string): AdminUserDto {
  if (suspended === (user.status === "suspended")) return user;
  return suspended
    ? { ...user, status: "suspended", suspendedAt: nowIso }
    : { ...user, status: "active", suspendedAt: null };
}

export type AdminUserBadge = "verified" | "unverified" | "suspended";

/**
 * One status for the list badge: suspended wins; otherwise students count as
 * verified once `student_profiles.verified_at` is set, supporters once their
 * e-mail is verified.
 */
export function userBadge(user: AdminUserDto): AdminUserBadge {
  if (user.status === "suspended") return "suspended";
  const verified = user.role === "student" ? user.student.verifiedAt : user.emailVerifiedAt;
  return verified ? "verified" : "unverified";
}

export const BADGE_TONE: Record<AdminUserBadge, AdminStatusTone> = {
  verified: "success",
  unverified: "pending",
  suspended: "error",
};

/** True when the e-mail sits on the university's SSO domain (or a sub-domain of it). */
export function isOnUniversityDomain(email: string, domain: string | null): boolean {
  if (!domain) return false;
  const host = email.split("@")[1]?.toLowerCase() ?? "";
  const expected = domain.toLowerCase();
  return host === expected || host.endsWith(`.${expected}`);
}
