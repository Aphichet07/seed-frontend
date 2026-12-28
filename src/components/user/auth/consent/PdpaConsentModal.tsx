"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CONSENT_TRANSLATIONS } from "@/i18n/user/consent.translations";
import {
  consentService,
  CURRENT_PDPA_POLICY_VERSION,
} from "@/services/user/consent.service";
import type { SupportedLocale } from "@/types/shared";

interface PdpaConsentModalProps {
  open: boolean;
  locale: SupportedLocale;
  onAccepted: () => void;
  onDeclined: () => void;
}

/**
 * Centered Pop-up Modal for First-Time PDPA Privacy Policy & Consent (PS-15).
 * Triggered right after finishing Sign Up (Interests step).
 * Single-column clean scrollable reader (no left TOC box) + timestamp recording.
 */
export function PdpaConsentModal({
  open,
  locale,
  onAccepted,
  onDeclined,
}: PdpaConsentModalProps) {
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedMarketing, setAcceptedMarketing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  const t = CONSENT_TRANSLATIONS[locale];
  const canAccept = acceptedPrivacy && acceptedTerms && !isSubmitting;

  const handleAccept = async () => {
    setErrorMessage(null);
    if (!acceptedPrivacy || !acceptedTerms) {
      setErrorMessage(t.errors.mustAcceptRequired);
      return;
    }

    setIsSubmitting(true);
    try {
      await consentService.acceptPolicy({
        policyVersion: CURRENT_PDPA_POLICY_VERSION,
        acceptedPrivacyPolicy: acceptedPrivacy,
        acceptedTermsOfService: acceptedTerms,
        acceptedMarketingUpdates: acceptedMarketing,
        locale,
      });
      onAccepted();
    } catch {
      setErrorMessage(t.errors.genericFailed);
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/50 backdrop-blur-[4px] p-3 sm:p-5"
    >
      <div className="my-auto w-full max-w-[660px] max-h-[92dvh] flex flex-col rounded-[20px] sm:rounded-[24px] border border-[var(--color-border-subtle)] bg-white shadow-2xl overflow-hidden animate-fade-in-slide">
        {/* Header */}
        <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-3.5 border-b border-[var(--color-border-subtle)]/70 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--color-action)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-action)]">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              </svg>
              <span>{t.badge}</span>
            </span>
            <span className="rounded-[6px] bg-[#f2f4f8] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
              {t.versionLabel} · {t.effectiveDate}
            </span>
          </div>

          <h2 className="mt-2 text-[18px] sm:text-[21px] font-medium tracking-[-0.02em] text-[var(--color-secondary)] leading-tight">
            {t.title}
          </h2>
          <p className="mt-0.5 text-[12.5px] sm:text-[13px] text-[var(--color-text-muted)] leading-snug">
            {t.subtitle}
          </p>
        </div>

        {/* Single-Column Scrollable Concise Policy Reader */}
        <div className="flex-1 min-h-[140px] overflow-y-auto px-4 sm:px-6 py-3.5 bg-[#fcfcfd] space-y-3.5">
          {t.sections.map((sec) => (
            <article
              key={sec.id}
              className="space-y-1.5 pb-4 border-b border-[var(--color-border-subtle)]/60 last:border-b-0 last:pb-0"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-[5px] bg-black/[0.06] px-1.5 py-0.5 text-[11px] font-medium text-[var(--color-secondary)] tabular-nums">
                  {sec.number}
                </span>
                <h3 className="text-[14.5px] sm:text-[15.5px] font-medium text-[var(--color-secondary)]">
                  {sec.title}
                </h3>
              </div>
              <p className="text-[13px] text-black/75 leading-relaxed">
                {sec.summary}
              </p>
              <ul className="space-y-1 pl-4 list-disc text-[12.5px] sm:text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                {sec.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Footer: Checkboxes + Actions */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-[var(--color-border-subtle)]/70 bg-white space-y-3 shrink-0">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/8 px-3.5 py-2 text-[12.5px] font-medium text-[var(--color-status-error)]"
            >
              {errorMessage}
            </div>
          )}

          <div className="space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedPrivacy}
                onChange={(e) => {
                  setAcceptedPrivacy(e.target.checked);
                  if (errorMessage) setErrorMessage(null);
                }}
                className="mt-0.5 h-[17px] w-[17px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
              />
              <span className="text-[13px] sm:text-[13.5px] text-[var(--color-secondary)] leading-snug">
                {t.checkboxes.privacyPolicy}
                <span className="text-[var(--color-status-error)]"> *</span>
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  if (errorMessage) setErrorMessage(null);
                }}
                className="mt-0.5 h-[17px] w-[17px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
              />
              <span className="text-[13px] sm:text-[13.5px] text-[var(--color-secondary)] leading-snug">
                {t.checkboxes.termsOfService}
                <span className="text-[var(--color-status-error)]"> *</span>
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={acceptedMarketing}
                onChange={(e) => setAcceptedMarketing(e.target.checked)}
                className="mt-0.5 h-[17px] w-[17px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
              />
              <span className="text-[13px] sm:text-[13.5px] text-[var(--color-secondary)] leading-snug">
                {t.checkboxes.marketingOptional}{" "}
                <span className="text-[12px] text-[var(--color-text-muted)]">
                  {t.checkboxes.optionalTag}
                </span>
              </span>
            </label>
          </div>

          <div className="pt-0.5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2">
            <button
              type="button"
              onClick={onDeclined}
              disabled={isSubmitting}
              className="w-full sm:w-auto min-h-[40px] py-2 px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[13.5px] font-medium text-[var(--color-text-muted)] hover:border-black/35 hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
            >
              {t.actions.decline}
            </button>

            <button
              type="button"
              onClick={handleAccept}
              disabled={!canAccept}
              className="w-full sm:w-auto min-h-[40px] py-2 px-6 rounded-[10px] bg-[var(--color-action)] text-[14px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t.actions.accepting : t.actions.accept}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
