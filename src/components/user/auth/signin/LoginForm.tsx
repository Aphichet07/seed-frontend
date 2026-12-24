"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { USE_MOCK_DATA } from "@/lib/api-client";
import { authService } from "@/services/user/auth.service";
import { GoogleAuthButton } from "../shared/GoogleAuthButton";
import { MicrosoftAuthButton } from "../shared/MicrosoftAuthButton";

interface LoginFormProps {
  t: AuthTranslations["login"];
}

type LoginChannel = "student" | "supporter";

/**
 * Interactive Login Form aligned with Seeds API Swagger:
 * - Student: Microsoft SSO (@kmutt.ac.th) ONLY -> POST /auth/university-sso
 * - Investor / Supporter: Google OAuth (POST /auth/google) OR Email & Password (POST /auth/login)
 */
export function LoginForm({ t }: LoginFormProps) {
  const router = useRouter();
  const [channel, setChannel] = useState<LoginChannel>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const isStudent = channel === "student";

  const handleChannelChange = (nextChannel: LoginChannel) => {
    setChannel(nextChannel);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const redirectAfterLogin = () => {
    router.push("/explore");
  };

  const handleMicrosoftLogin = async () => {
    setErrorMessage(null);
    setStatusMessage(t.roles.student.mockMicrosoftNotice);
    if (USE_MOCK_DATA) {
      setIsSubmitting(true);
      try {
        await authService.loginWithUniversitySso({ idToken: "mock_kmutt_sso_id_token" });
        redirectAfterLogin();
      } catch {
        setErrorMessage(t.errors.genericFailed);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setStatusMessage(t.roles.supporter.mockGoogleNotice);
    if (USE_MOCK_DATA) {
      setIsSubmitting(true);
      try {
        await authService.loginWithGoogle({ idToken: "mock_google_id_token" });
        redirectAfterLogin();
      } catch {
        setErrorMessage(t.errors.genericFailed);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleForgotPassword = async () => {
    setErrorMessage(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setStatusMessage(t.forgotPasswordPrompt);
      return;
    }

    try {
      const res = await authService.requestPasswordReset({
        email: trimmedEmail,
      });
      setStatusMessage(res.message);
    } catch {
      setErrorMessage(t.errors.genericFailed);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage(t.errors.emailRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage(t.errors.emailInvalid);
      return;
    }
    if (!password) {
      setErrorMessage(t.errors.passwordRequired);
      return;
    }
    if (password.length < 8) {
      setErrorMessage(t.errors.passwordTooShort);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await authService.login(
        {
          email: trimmedEmail,
          password,
        },
        "supporter"
      );
      setStatusMessage(
        `${t.mockSuccessPrefix} ${result.user.email} (${result.user.role})`
      );
      window.setTimeout(redirectAfterLogin, 400);
    } catch {
      setErrorMessage(t.errors.genericFailed);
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

        {/* Role / Login Channel Switcher */}
        <div
          role="tablist"
          aria-label={t.roleSelectorLabel}
          className="mt-3.5 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-[14px] bg-[#f3f5f9] border border-black/[0.05]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isStudent}
            onClick={() => handleChannelChange("student")}
            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-[10px] text-left transition-all cursor-pointer ${
              isStudent
                ? "bg-white text-[var(--color-secondary)] shadow-sm ring-1 ring-black/[0.06]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
            }`}
          >
            <span className="text-[14px] sm:text-[15px] font-medium truncate">
              {t.roles.student.label}
            </span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isStudent
                  ? "bg-[var(--color-action)]/12 text-[var(--color-action)]"
                  : "bg-black/[0.06] text-[var(--color-text-muted)]"
              }`}
            >
              {t.roles.student.badge}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isStudent}
            onClick={() => handleChannelChange("supporter")}
            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-[10px] text-left transition-all cursor-pointer ${
              !isStudent
                ? "bg-white text-[var(--color-secondary)] shadow-sm ring-1 ring-black/[0.06]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
            }`}
          >
            <span className="text-[14px] sm:text-[15px] font-medium truncate">
              {t.roles.supporter.label}
            </span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                !isStudent
                  ? "bg-[var(--color-action)]/12 text-[var(--color-action)]"
                  : "bg-black/[0.06] text-[var(--color-text-muted)]"
              }`}
            >
              {t.roles.supporter.badge}
            </span>
          </button>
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

        {/* CHANNEL 1: STUDENT — MICROSOFT SSO ONLY */}
        {isStudent ? (
          <div
            key="student-sso"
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
                  {t.roles.student.ssoTitle}
                </h2>
                <p className="mt-1 text-[13px] sm:text-[14px] font-normal text-[var(--color-text-muted)] leading-relaxed">
                  {t.roles.student.ssoDescription}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <MicrosoftAuthButton
                label={t.roles.student.microsoftButton}
                onClick={handleMicrosoftLogin}
                disabled={isSubmitting}
              />
            </div>

            <p className="mt-3.5 text-[12px] text-[var(--color-text-muted)]">
              {t.roles.student.ssoHint}
            </p>
          </div>
        ) : (
          /* CHANNEL 2: GENERAL / SUPPORTER — GOOGLE OAUTH OR EMAIL & PASSWORD */
          <div key="supporter-login" className="mt-4 animate-fade-in-slide">
            <GoogleAuthButton
              label={t.roles.supporter.googleButton}
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
            />

            <div className="my-3.5 flex items-center gap-3 sm:gap-4">
              <div className="h-[1px] flex-1 bg-[var(--color-border-subtle)]" />
              <span className="text-[11px] sm:text-[12.5px] font-normal tracking-wide text-black/50 text-center">
                {t.roles.supporter.orDivider}
              </span>
              <div className="h-[1px] flex-1 bg-[var(--color-border-subtle)]" />
            </div>

            <form id="seeds-login-form" onSubmit={handleSubmit} noValidate>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-[14px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]"
                  >
                    {t.roles.supporter.emailLabel}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.roles.supporter.emailPlaceholder}
                    className="mt-1 w-full h-[42px] rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3.5 sm:px-4 text-[14px] sm:text-[15px] text-[var(--color-secondary)] placeholder:text-black/45 focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-[14px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]"
                  >
                    {t.passwordLabel}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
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

                  <div className="mt-1.5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[12px] font-normal text-black/50 underline hover:text-[var(--color-action)] transition-colors cursor-pointer"
                    >
                      {t.forgotPassword}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Bottom Submit CTA (General Email only) + Legal Terms */}
      <div className="mt-4 sm:mt-5">
        {!isStudent && (
          <button
            type="submit"
            form="seeds-login-form"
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
          {t.legalPrefix}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {t.termsOfService}
          </Link>
          {t.legalAnd}
          <Link
            href="/#features"
            className="underline hover:text-[var(--color-action)] transition-colors"
          >
            {t.privacyPolicy}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
