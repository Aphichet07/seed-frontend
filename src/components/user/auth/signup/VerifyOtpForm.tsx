"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthTranslations } from "@/i18n/user/auth.translations";
import { authService } from "@/services/user/auth.service";

interface VerifyOtpFormProps {
  t: AuthTranslations["verifyOtp"];
  shared: Pick<
    AuthTranslations["login"],
    "legalPrefix" | "termsOfService" | "legalAnd" | "privacyPolicy" | "errors"
  >;
}

const OTP_LENGTH = 6;

/**
 * Interactive 6-digit OTP verification form matching Figma node 411:610.
 * Supports typing auto-advance, Backspace navigation, and pasting a 6-digit code.
 */
export function VerifyOtpForm({ t, shared }: VerifyOtpFormProps) {
  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [email, setEmail] = useState("thanakorn.envv@kmutt.ac.th");
  const [refCode, setRefCode] = useState("569482");
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("seeds_signup_draft");
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft?.email) setEmail(draft.email);
        if (draft?.refCode) setRefCode(draft.refCode);
      }
    } catch {
      // Fallback to default mock email/refCode
    }
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      cleaned
        .slice(0, OTP_LENGTH - index)
        .split("")
        .forEach((char, offset) => {
          next[index + offset] = char;
        });
      setDigits(next);
      const nextFocus = Math.min(OTP_LENGTH - 1, index + cleaned.length);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setErrorMessage(null);
    try {
      const res = await authService.resendOtp({ email });
      setRefCode(res.refCode);
      setResendCooldown(30);
      setStatusMessage(t.resentSuccess);
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const otp = digits.join("");
    if (otp.length < OTP_LENGTH) {
      setErrorMessage(t.errorIncomplete);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.verifyOtp({ email, otp, refCode });
      router.push("/signup/profile-setup");
    } catch {
      setErrorMessage(shared.errors.genericFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 justify-between">
      <div>
        {/* Heading */}
        <div>
          <h1 className="text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] leading-snug">
            {t.title}
          </h1>
          <p className="mt-1.5 text-[14px] sm:text-[16px] font-normal text-black/50 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Enter Verification Code Info */}
        <div className="mt-7 sm:mt-8">
          <h2 className="text-[17px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
            {t.codeHeading}
          </h2>
          <p className="mt-1.5 text-[14px] sm:text-[16px] font-normal text-black/55 break-all">
            {t.sentToPrefix}{" "}
            <span className="underline text-[var(--color-secondary)]">
              {email}
            </span>
          </p>
          <p className="mt-2.5 text-[14px] sm:text-[15px] font-medium text-[var(--color-secondary)]">
            {t.refCodeLabel}: <span className="tabular-nums">{refCode}</span>
          </p>
        </div>

        {/* Feedback Alerts */}
        {errorMessage && (
          <div
            role="alert"
            className="mt-5 rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/5 px-4 py-3 text-[13px] text-[var(--color-status-error)] animate-fade-in-slide"
          >
            {errorMessage}
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="mt-5 rounded-[10px] border border-[var(--color-status-success)]/35 bg-[var(--color-status-success)]/8 px-4 py-3 text-[13px] text-[#008a00] animate-fade-in-slide"
          >
            {statusMessage}
          </div>
        )}

        {/* 6-Digit OTP Input Boxes */}
        <form
          id="seeds-otp-form"
          onSubmit={handleSubmit}
          className="mt-6 sm:mt-7"
          noValidate
        >
          <div className="mx-auto max-w-[540px]">
            <div className="grid grid-cols-6 gap-2 sm:gap-3.5">
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  aria-label={`OTP digit ${index + 1}`}
                  className="h-[52px] sm:h-[62px] w-full rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-center text-[20px] sm:text-[24px] font-medium text-[var(--color-secondary)] tabular-nums focus:outline-none focus:border-[var(--color-action)] focus:ring-2 focus:ring-[var(--color-action)]/15 transition-all"
                />
              ))}
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0}
                className="text-[12px] sm:text-[13px] font-normal text-black/55 underline hover:text-[var(--color-action)] transition-colors cursor-pointer disabled:no-underline disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {resendCooldown > 0
                  ? `${t.resendCooldownPrefix} ${resendCooldown}s`
                  : t.resendButton}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Bottom CTA + Terms */}
      <div className="mt-10 sm:mt-14">
        <button
          type="submit"
          form="seeds-otp-form"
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
