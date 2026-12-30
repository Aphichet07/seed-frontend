"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { authService } from "@/services/user/auth.service";
import { saveUserRole } from "@/lib/user-session";
import type { SignUpAccountRole, SupporterType } from "@/types/user/auth";
import { VerifiedEmailPill } from "../shared/VerifiedEmailPill";

interface ProfileSetupFormProps {
  t: AuthTranslations["profileSetup"];
  roleLabels: AuthTranslations["signup"]["roles"];
  shared: Pick<
    AuthTranslations["login"],
    "legalPrefix" | "termsOfService" | "legalAnd" | "privacyPolicy" | "errors"
  >;
}

const SUPPORTER_TYPE_OPTIONS: SupporterType[] = [
  "ANGEL_INVESTOR",
  "ALUMNI",
  "MENTOR",
  "GENERAL_SUPPORTER",
];

/**
 * Step 2: Role-aware Profile Setup form:
 * - STUDENT_CREATOR -> University profile (Full Name, Major, Faculty, Academic Year, University, City)
 * - SUPPORTER (Investor / Supporter) -> Supporter profile (Full Name, Supporter Type, Organization, Occupation, City)
 */
export function ProfileSetupForm({
  t,
  roleLabels,
  shared,
}: ProfileSetupFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("thanakorn.envv@kmutt.ac.th");
  const [role, setRole] = useState<SignUpAccountRole>("STUDENT_CREATOR");

  // Shared fields
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");

  // Student Creator fields
  const [major, setMajor] = useState("");
  const [faculty, setFaculty] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [university, setUniversity] = useState("");

  // General / Supporter fields (Supporter Type is optional)
  const [supporterType, setSupporterType] = useState<SupporterType | "">("");
  const [organization, setOrganization] = useState("");
  const [occupation, setOccupation] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("seeds_signup_draft");
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft?.email) setEmail(draft.email);
        if (
          draft?.role === "STUDENT_CREATOR" ||
          draft?.role === "SUPPORTER"
        ) {
          setRole(draft.role);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isStudent = role === "STUDENT_CREATOR";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (isStudent) {
      if (
        !fullName.trim() ||
        !major.trim() ||
        !faculty.trim() ||
        !academicYear.trim() ||
        !university.trim() ||
        !city.trim()
      ) {
        setErrorMessage(t.errorRequiredFields);
        return;
      }
    } else {
      if (!fullName.trim() || !occupation.trim() || !city.trim()) {
        setErrorMessage(t.errorRequiredFields);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      await authService.completeProfileSetup(
        isStudent
          ? {
              role,
              fullName: fullName.trim(),
              major: major.trim(),
              faculty: faculty.trim(),
              academicYear: academicYear.trim(),
              university: university.trim(),
              city: city.trim(),
            }
          : {
              role,
              fullName: fullName.trim(),
              supporterType: supporterType || undefined,
              organization: organization.trim() || undefined,
              occupation: occupation.trim(),
              city: city.trim(),
            }
      );
      if (!isStudent) {
        saveUserRole("supporter");
        try {
          window.localStorage.setItem(
            "seeds_supporter_profile_v2",
            JSON.stringify({
              displayName: fullName.trim(),
              sso: {
                studentId: supporterType || "General Supporter",
                major: occupation.trim(),
                faculty: organization.trim() || "Independent",
                university: city.trim(),
                universityEmail: email,
                verifiedAt: "",
              },
            })
          );
        } catch {
          // Ignore storage errors
        }
      }
      router.push("/signup/interests");
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full h-[45px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 sm:px-5 text-[14px] sm:text-[16px] text-[var(--color-secondary)] placeholder:text-black/45 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all";

  const labelClass =
    "block text-[15px] sm:text-[18px] font-medium text-[var(--color-secondary)]";

  return (
    <div className="flex flex-col flex-1 justify-between">
      <div>
        {/* Verified Email Badge Row */}
        <div className="flex justify-end mb-2">
          <VerifiedEmailPill labelPrefix={t.verifiedPrefix} email={email} />
        </div>

        {/* Dynamic Heading per Role */}
        <div>
          <h1 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] leading-snug">
            {isStudent ? t.title : t.investorTitle}
          </h1>
          <p className="mt-1 text-[13.5px] sm:text-[16px] font-normal text-black/50 leading-relaxed">
            {isStudent ? t.subtitle : t.investorSubtitle}
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mt-4 rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/5 px-4 py-3 text-[13px] text-[var(--color-status-error)] animate-fade-in-slide"
          >
            {errorMessage}
          </div>
        )}

        {/* Profile Form Fields */}
        <form
          id="seeds-profile-setup-form"
          onSubmit={handleSubmit}
          className="mt-5 space-y-4"
          noValidate
        >
          {/* Role (Read-only display) */}
          <div>
            <span className={labelClass}>
              {t.roleLabel}
              <span className="text-[var(--color-status-error)]"> *</span>
            </span>
            <div className="mt-1.5 flex items-center gap-3 w-full min-h-[45px] py-2 rounded-[10px] border border-[var(--color-border-subtle)] bg-[#f4f5f7] px-3.5 sm:px-4">
              {isStudent ? (
                <img
                  src="/assets/auth/icon-student-cap.png"
                  alt=""
                  width={24}
                  height={24}
                  className="block w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] object-contain shrink-0"
                />
              ) : (
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/12 text-[var(--color-action)] text-[12px] font-bold">
                  ฿
                </span>
              )}
              <span className="text-[13.5px] sm:text-[15px] font-medium text-[var(--color-secondary)] leading-snug">
                {roleLabels[role].label}
              </span>
            </div>
          </div>

          {/* Full Name (Both Roles) */}
          <div>
            <label htmlFor="profile-fullname" className={labelClass}>
              {t.fullNameLabel}
              <span className="text-[var(--color-status-error)]"> *</span>
            </label>
            <input
              id="profile-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={
                isStudent
                  ? t.fullNamePlaceholder
                  : t.investorFullNamePlaceholder
              }
              className={inputClass}
            />
          </div>

          {isStudent ? (
            <>
              <div>
                <label htmlFor="profile-major" className={labelClass}>
                  {t.majorLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="profile-major"
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder={t.majorPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="profile-faculty" className={labelClass}>
                  {t.facultyLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="profile-faculty"
                  type="text"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  placeholder={t.facultyPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="profile-year" className={labelClass}>
                  {t.academicYearLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="profile-year"
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder={t.academicYearPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="profile-university" className={labelClass}>
                  {t.universityLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="profile-university"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder={t.universityPlaceholder}
                  className={inputClass}
                />
              </div>
            </>
          ) : (
            <>
              {/* Supporter Type (Optional) */}
              <div>
                <label htmlFor="profile-supporter-type" className={labelClass}>
                  {t.supporterTypeLabel}
                </label>
                <select
                  id="profile-supporter-type"
                  value={supporterType}
                  onChange={(e) =>
                    setSupporterType(e.target.value as SupporterType | "")
                  }
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="">{t.supporterTypePlaceholder}</option>
                  {SUPPORTER_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {t.supporterTypes[opt]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Organization / Company (Optional) */}
              <div>
                <label htmlFor="profile-organization" className={labelClass}>
                  {t.organizationLabel}
                </label>
                <input
                  id="profile-organization"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={t.organizationPlaceholder}
                  className={inputClass}
                />
              </div>

              {/* Occupation / Role */}
              <div>
                <label htmlFor="profile-occupation" className={labelClass}>
                  {t.occupationLabel}
                  <span className="text-[var(--color-status-error)]"> *</span>
                </label>
                <input
                  id="profile-occupation"
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder={t.occupationPlaceholder}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {/* City (Both Roles) */}
          <div>
            <label htmlFor="profile-city" className={labelClass}>
              {t.cityLabel}
              <span className="text-[var(--color-status-error)]"> *</span>
            </label>
            <input
              id="profile-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t.cityPlaceholder}
              className={inputClass}
            />
          </div>
        </form>
      </div>

      {/* Bottom CTA + Terms */}
      <div className="mt-8 sm:mt-10">
        <button
          type="submit"
          form="seeds-profile-setup-form"
          disabled={isSubmitting}
          className="btn-shimmer group mb-3 flex items-center justify-center gap-2.5 w-full h-[48px] rounded-[10px] bg-[var(--color-action)] text-[15px] sm:text-[16px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.995] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? t.submittingButton : t.submitButton}</span>
          {!isSubmitting && (
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] -scale-y-100 rotate-180 transition-transform duration-200 group-hover:translate-x-1">
              <img
                src="/assets/auth/icon-arrow-right-white.svg"
                alt=""
                width={18}
                height={18}
                className="block w-[18px] h-[18px]"
              />
            </span>
          )}
        </button>

        <p className="text-[12px] font-normal text-[var(--color-secondary)]">
          {shared.legalPrefix}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.termsOfService}
          </Link>
          {shared.legalAnd}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {shared.privacyPolicy}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
