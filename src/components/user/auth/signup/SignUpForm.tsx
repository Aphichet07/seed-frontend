"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { USE_MOCK_DATA } from "@/lib/api-client";
import { saveUserRole } from "@/lib/user-session";
import { authService } from "@/services/user/auth.service";
import type { SignUpAccountRole } from "@/types/user/auth";
import { GoogleAuthButton } from "../shared/GoogleAuthButton";
import { MicrosoftAuthButton } from "../shared/MicrosoftAuthButton";

interface SignUpFormProps {
  t: AuthTranslations["signup"];
  shared: Pick<
    AuthTranslations["login"],
    "legalPrefix" | "termsOfService" | "legalAnd" | "privacyPolicy" | "errors"
  >;
}

/**
 * Role-aware Sign Up Form:
 * - Student Creator: Microsoft SSO (@kmutt.ac.th) ONLY -> skips OTP straight to /signup/profile-setup
 * - Investor / Supporter: Google OAuth OR Email & Password -> /signup/verify-otp -> /signup/profile-setup
 */
export function SignUpForm({ t, shared }: SignUpFormProps) {
  const router = useRouter();
  const [role, setRole] = useState<SignUpAccountRole>("STUDENT_CREATOR");
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const isStudent = role === "STUDENT_CREATOR";
  const activeRoleCopy = t.roles[role];

  const handleSelectRole = (nextRole: SignUpAccountRole) => {
    setRole(nextRole);
    setRoleMenuOpen(false);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handleMicrosoftSignUp = () => {
    setErrorMessage(null);
    if (USE_MOCK_DATA) {
      setStatusMessage(t.roles.STUDENT_CREATOR.mockSsoNotice);
      try {
        saveUserRole("student");
        window.sessionStorage.setItem(
          "seeds_signup_draft",
          JSON.stringify({
            email: "thanakorn.envv@kmutt.ac.th",
            role: "STUDENT_CREATOR",
            viaSso: true,
          })
        );
      } catch {
        // Ignore storage errors
      }
      window.setTimeout(() => {
        router.push("/signup/interests");
      }, 450);
      return;
    }

    // Live mode: Obtain Microsoft Entra ID token via MSAL -> authService.loginWithUniversitySso({ idToken })
    setStatusMessage(t.roles.STUDENT_CREATOR.mockSsoNotice);
  };

  const handleGoogleSignUp = () => {
    setErrorMessage(null);
    if (USE_MOCK_DATA) {
      try {
        saveUserRole("supporter");
        window.sessionStorage.setItem(
          "seeds_signup_draft",
          JSON.stringify({
            email: "investor@company.com",
            role: "SUPPORTER",
            viaSso: true,
          })
        );
      } catch {
        // Ignore storage errors
      }
      router.push("/signup/profile-setup");
      return;
    }

    // Live mode: Obtain Google ID token -> authService.loginWithGoogle({ idToken })
    setStatusMessage(t.roles.SUPPORTER.mockSsoNotice);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage(shared.errors.emailRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage(shared.errors.emailInvalid);
      return;
    }
    if (!password) {
      setErrorMessage(shared.errors.passwordRequired);
      return;
    }
    if (password.length < 8) {
      setErrorMessage(shared.errors.passwordTooShort);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authService.register({
        role: "SUPPORTER",
        email: trimmedEmail,
        password,
        displayName: trimmedEmail.split("@")[0] || "SEEDs Supporter",
      });
      try {
        saveUserRole("supporter");
        window.sessionStorage.setItem(
          "seeds_signup_draft",
          JSON.stringify({
            email: res.email,
            role: "SUPPORTER",
            refCode: res.refCode ?? "569482",
            viaSso: false,
          })
        );
      } catch {
        // Ignore storage errors
      }
      router.push("/signup/verify-otp");
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 justify-start">
      <div>
        {/* Heading */}
        <div>
          <h1 className="text-[20px] sm:text-[22px] font-medium text-[var(--color-secondary)] leading-snug">
            {t.title}
          </h1>
          <p className="mt-0.5 text-[13px] sm:text-[14.5px] font-normal text-black/50 leading-snug">
            {t.subtitle}
          </p>
        </div>

        {/* Select Account Role Dropdown FIRST so the UI adapts immediately */}
        <div className="relative mt-3.5 sm:mt-4">
          <label className="block text-[14px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]">
            {t.roleLabel}
            <span className="text-[var(--color-status-error)]"> *</span>
          </label>

          <button
            type="button"
            onClick={() => setRoleMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={roleMenuOpen}
            className="mt-1.5 flex items-center justify-between gap-2.5 sm:gap-3 w-full min-h-[44px] py-2 rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 sm:px-4 text-left hover:border-black/40 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all cursor-pointer"
          >
            <span className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              {isStudent ? (
                <img
                  src="/assets/auth/icon-student-cap.png"
                  alt=""
                  width={24}
                  height={24}
                  className="block w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] object-contain shrink-0"
                />
              ) : (
                <span className="flex h-[22px] w-[22px] sm:h-[26px] sm:w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/12 text-[var(--color-action)] text-[12px] sm:text-[13px] font-bold">
                  ฿
                </span>
              )}
              <span className="text-[13.5px] sm:text-[16px] font-medium text-[var(--color-secondary)] leading-snug">
                {activeRoleCopy.label}
              </span>
            </span>

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`shrink-0 text-black/70 transition-transform duration-200 ${
                roleMenuOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {roleMenuOpen && (
            <div
              role="listbox"
              aria-label={t.roleLabel}
              className="absolute left-0 right-0 mt-1.5 rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)] z-30 animate-fade-in-slide"
            >
              {(["STUDENT_CREATOR", "SUPPORTER"] as const).map((optionRole) => {
                const isOptionSelected = role === optionRole;
                const optionCopy = t.roles[optionRole];
                return (
                  <button
                    key={optionRole}
                    type="button"
                    role="option"
                    aria-selected={isOptionSelected}
                    onClick={() => handleSelectRole(optionRole)}
                    className={`flex items-start gap-3 w-full rounded-[9px] px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isOptionSelected
                        ? "bg-[var(--color-action)]/10 text-[var(--color-action)]"
                        : "hover:bg-neutral-50 text-[var(--color-secondary)]"
                    }`}
                  >
                    {optionRole === "STUDENT_CREATOR" ? (
                      <img
                        src="/assets/auth/icon-student-cap.png"
                        alt=""
                        width={24}
                        height={24}
                        className="mt-0.5 block w-[24px] h-[24px] object-contain shrink-0"
                      />
                    ) : (
                      <span className="mt-0.5 flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[var(--color-action)]/12 text-[var(--color-action)] text-[12px] font-bold">
                        ฿
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-[14px] sm:text-[15px] font-medium leading-snug">
                        {optionCopy.label}
                      </p>
                      <p className="mt-0.5 text-[12px] font-normal text-[var(--color-text-muted)]">
                        {optionCopy.shortHint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Feedback Alerts */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-4 rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/5 px-4 py-3 text-[13px] text-[var(--color-status-error)] animate-fade-in-slide"
          >
            {errorMessage}
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="mt-4 rounded-[10px] border border-[var(--color-status-success)]/35 bg-[var(--color-status-success)]/8 px-4 py-3 text-[13px] text-[#008a00] animate-fade-in-slide"
          >
            {statusMessage}
          </div>
        )}

        {/* STUDENT CREATOR: Microsoft SSO ONLY */}
        {isStudent ? (
          <div
            key="student-sso-only"
            className="mt-6 rounded-[18px] border border-[var(--color-border-subtle)]/90 bg-[#fafbfd] p-5 sm:p-6 animate-fade-in-slide"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-action)]/12">
                <img
                  src="/assets/landing/icon-verify-filled.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="block w-[20px] h-[20px]"
                />
              </span>
              <div>
                <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
                  {t.roles.STUDENT_CREATOR.ssoOnlyTitle}
                </h2>
                <p className="mt-1 text-[13px] sm:text-[14px] font-normal text-[var(--color-text-muted)] leading-relaxed">
                  {t.roles.STUDENT_CREATOR.ssoOnlyDescription}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <MicrosoftAuthButton
                label={t.roles.STUDENT_CREATOR.ssoButton}
                onClick={handleMicrosoftSignUp}
                disabled={isSubmitting}
              />
            </div>

            <p className="mt-3.5 text-[12px] text-[var(--color-text-muted)]">
              {t.roles.STUDENT_CREATOR.ssoOnlyHint}
            </p>
          </div>
        ) : (
          /* INVESTOR / SUPPORTER: Google SSO OR General Email & Password */
          <div key="supporter-signup" className="mt-4 animate-fade-in-slide">
            <GoogleAuthButton
              label={t.roles.SUPPORTER.ssoButton}
              onClick={handleGoogleSignUp}
              disabled={isSubmitting}
            />

            <div className="my-3.5 flex items-center gap-3 sm:gap-4">
              <div className="h-[1px] flex-1 bg-[var(--color-border-subtle)]" />
              <span className="text-[11px] sm:text-[12.5px] font-normal tracking-wide text-black/50 text-center">
                {t.orDivider}
              </span>
              <div className="h-[1px] flex-1 bg-[var(--color-border-subtle)]" />
            </div>

            <form id="seeds-signup-form" onSubmit={handleSubmit} noValidate>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-[14px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]"
                  >
                    {t.emailLabel}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </label>
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.roles.SUPPORTER.emailPlaceholder}
                    className="mt-1 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 sm:px-4 text-[14px] sm:text-[15px] text-[var(--color-secondary)] placeholder:text-black/45 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-[14px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]"
                  >
                    {t.passwordLabel}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="signup-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passwordPlaceholder}
                      className="w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white pl-3.5 sm:pl-4 pr-12 text-[14px] sm:text-[15px] text-[var(--color-secondary)] placeholder:text-black/45 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-black/45 hover:text-black transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Bottom CTA (Supporter Email Submit) + Terms */}
      <div className="mt-4 sm:mt-5">
        {!isStudent && (
          <button
            type="submit"
            form="seeds-signup-form"
            disabled={isSubmitting}
            className="btn-shimmer group mb-2.5 flex items-center justify-center gap-2.5 w-full h-[44px] sm:h-[46px] rounded-[10px] bg-[var(--color-action)] text-[15px] sm:text-[16px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(29,108,226,0.55)] hover:bg-[var(--color-action-hover)] active:scale-[0.995] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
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
        )}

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
