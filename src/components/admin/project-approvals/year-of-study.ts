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
    now.getUTCMonth() >= ACADEMIC_YEAR_START_MONTH
      ? now.getUTCFullYear()
      : now.getUTCFullYear() - 1;
  const year = PROGRAMME_YEARS - (graduationYear - (academicYear + 1));
  return year >= 1 ? year : null;
}
