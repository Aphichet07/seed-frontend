"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/shared/Skeleton";
import { CONSENT_TRANSLATIONS } from "@/i18n/user/consent.translations";
import {
  consentService,
  CURRENT_PDPA_POLICY_VERSION,
} from "@/services/user/consent.service";
import type { SupportedLocale } from "@/types/shared";

const LOCALE_STORAGE_KEY = "seeds_locale";

/**
 * First-Time PDPA Privacy Policy & Platform Consent Page (Jira PS-15).
 * - Shown only on first-time signup / first login when user has not accepted current policy version.
 * - Records exact acceptance timestamp (`acceptedAt`) & policy version.
 * - Includes clean Skeleton loading, responsive 2-column layout, and EN/TH switcher.
 */
export function PdpaConsentPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/explore";

  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [isLoading, setIsLoading] = useState(true);

  const [activeSectionId, setActiveSectionId] = useState("data-collected");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedMarketing, setAcceptedMarketing] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const readerContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage errors
    }

    let cancelled = false;
    consentService
      .getConsentRecord()
      .then((record) => {
        if (cancelled) return;
        if (
          record &&
          record.acceptedPrivacyPolicy &&
          record.acceptedTermsOfService &&
          record.policyVersion === CURRENT_PDPA_POLICY_VERSION
        ) {
          router.replace(nextPath.startsWith("/") ? nextPath : "/explore");
          return;
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [nextPath, router]);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors
    }
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const target = document.getElementById(`policy-${sectionId}`);
    if (target && readerContainerRef.current) {
      const containerTop =
        readerContainerRef.current.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      readerContainerRef.current.scrollBy({
        top: targetTop - containerTop - 16,
        behavior: "smooth",
      });
    }
  };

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
      router.push(nextPath.startsWith("/") ? nextPath : "/explore");
    } catch {
      setErrorMessage(t.errors.genericFailed);
      setIsSubmitting(false);
    }
  };

  const handleDecline = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen w-full bg-[#f8f9fb] text-[var(--color-secondary)] overflow-x-clip">
      {/* Minimal Top Bar: Brand + EN/TH Switcher */}
      <header className="w-full border-b border-[var(--color-border-subtle)]/70 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
          >
            <img
              src="/assets/landing/logo-seeds.svg"
              alt="SEEDS Logo"
              width={40}
              height={26}
              className="block h-[26px] w-[40px] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-[16px] font-semibold tracking-tight text-[var(--color-secondary)]">
              SEEDs
            </span>
          </Link>

          <div className="inline-flex items-center rounded-[10px] border border-[var(--color-border-subtle)] bg-[#f5f6f8] p-0.5 text-[12.5px] font-medium">
            {(["EN", "TH"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLocaleChange(code)}
                className={`h-[30px] px-3 rounded-[8px] transition-all cursor-pointer ${
                  locale === code
                    ? "bg-white text-[var(--color-secondary)] shadow-xs"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {isLoading ? (
          /* Clean Client-Side Skeleton State */
          <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <Skeleton className="h-6 w-52 rounded-[6px]" />
              <Skeleton className="h-8 w-80 max-w-full" />
              <Skeleton className="h-4 w-full max-w-[620px]" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-4 space-y-2.5">
                <Skeleton className="h-10 w-full rounded-[10px]" />
                <Skeleton className="h-10 w-full rounded-[10px]" />
                <Skeleton className="h-10 w-full rounded-[10px]" />
                <Skeleton className="h-32 w-full rounded-[14px] mt-4" />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <Skeleton className="h-[340px] w-full rounded-[16px]" />
                <Skeleton className="h-12 w-full rounded-[12px]" />
              </div>
            </div>
          </div>
        ) : (
          /* First-Time PDPA Policy Consent Card */
          <section className="rounded-[24px] sm:rounded-[28px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 lg:p-9 shadow-[0_14px_38px_-24px_rgba(15,23,42,0.12)] animate-fade-in-slide">
            {/* Header */}
            <div className="pb-6 border-b border-[var(--color-border-subtle)]/70">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--color-action)]/10 px-2.5 py-1 text-[12px] font-medium text-[var(--color-action)]">
                  <svg
                    width="13"
                    height="13"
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
                <span className="rounded-[6px] bg-[#f2f4f8] px-2.5 py-1 text-[12px] font-medium text-[var(--color-text-muted)]">
                  {t.versionLabel} · {t.effectiveDate}
                </span>
              </div>

              <h1 className="mt-3.5 text-[22px] sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--color-secondary)] leading-tight">
                {t.title}
              </h1>
              <p className="mt-1.5 max-w-[760px] text-[14px] sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Body: Left Section Nav & Highlights + Right Equal-Height Scrollable Policy Reader */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Column: Quick TOC + Key Privacy Commitments */}
              <aside className="lg:col-span-4 space-y-5">
                <div className="hidden lg:block">
                  <p className="text-[12px] font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
                    {t.tocHeading}
                  </p>
                  <nav aria-label="Policy sections" className="space-y-1">
                    {t.sections.map((sec) => {
                      const isActive = activeSectionId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`w-full flex items-center gap-2.5 rounded-[9px] px-3 py-2 text-left text-[13.5px] transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[var(--color-action)]/10 text-[var(--color-action)] font-medium"
                              : "text-[var(--color-text-muted)] hover:bg-neutral-100 hover:text-[var(--color-secondary)]"
                          }`}
                        >
                          <span className="text-[11.5px] tabular-nums opacity-70">
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Key Privacy Highlights Box */}
                <div className="rounded-[16px] border border-[var(--color-border-subtle)] bg-[#fafbfd] p-4 space-y-2.5">
                  <h2 className="text-[13.5px] font-medium text-[var(--color-secondary)]">
                    {t.highlightsTitle}
                  </h2>
                  <ul className="space-y-2">
                    {t.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] text-[var(--color-text-muted)] leading-snug"
                      >
                        <span className="mt-0.5 text-[var(--color-action)] shrink-0">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              {/* Right Column: Scrollable Policy Document (Matches Left Column Height Exactly) */}
              <div className="lg:col-span-8 relative lg:min-h-full">
                <div
                  ref={readerContainerRef}
                  className="max-h-[380px] sm:max-h-[430px] lg:max-h-none lg:absolute lg:inset-0 overflow-y-auto rounded-[16px] border border-[var(--color-border-subtle)] bg-[#fcfcfd] p-4 sm:p-6 space-y-6"
                >
                  {t.sections.map((sec) => (
                    <article
                      key={sec.id}
                      id={`policy-${sec.id}`}
                      className="space-y-2 pb-5 border-b border-[var(--color-border-subtle)]/60 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-[5px] bg-black/[0.06] px-2 py-0.5 text-[11px] font-medium text-[var(--color-secondary)] tabular-nums">
                          {sec.number}
                        </span>
                        <h2 className="text-[16px] sm:text-[17px] font-medium text-[var(--color-secondary)]">
                          {sec.title}
                        </h2>
                      </div>
                      <p className="text-[13.5px] sm:text-[14px] text-black/75 leading-relaxed">
                        {sec.summary}
                      </p>
                      <ul className="pt-1 space-y-1.5 pl-4 list-disc text-[13px] sm:text-[13.5px] text-[var(--color-text-muted)] leading-relaxed">
                        {sec.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Consent Checkboxes + Submit Footer */}
            <div className="mt-6 pt-6 border-t border-[var(--color-border-subtle)]/70 space-y-4">
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-[10px] border border-[var(--color-status-error)]/30 bg-[var(--color-status-error)]/8 px-4 py-2.5 text-[13px] font-medium text-[var(--color-status-error)] animate-fade-in-slide"
                >
                  {errorMessage}
                </div>
              )}

              <div className="space-y-3">
                {/* Required 1: PDPA Privacy Policy */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => {
                      setAcceptedPrivacy(e.target.checked);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="mt-0.5 h-[18px] w-[18px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
                  />
                  <span className="text-[13.5px] sm:text-[14px] text-[var(--color-secondary)] leading-snug">
                    {t.checkboxes.privacyPolicy}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </span>
                </label>

                {/* Required 2: Platform Terms */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="mt-0.5 h-[18px] w-[18px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
                  />
                  <span className="text-[13.5px] sm:text-[14px] text-[var(--color-secondary)] leading-snug">
                    {t.checkboxes.termsOfService}
                    <span className="text-[var(--color-status-error)]"> *</span>
                  </span>
                </label>

                {/* Optional 3: Marketing / Updates (Same crisp size & opacity as above, just optional) */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={acceptedMarketing}
                    onChange={(e) => setAcceptedMarketing(e.target.checked)}
                    className="mt-0.5 h-[18px] w-[18px] rounded-[5px] border-[var(--color-border-subtle)] accent-[var(--color-action)] cursor-pointer shrink-0"
                  />
                  <span className="text-[13.5px] sm:text-[14px] text-[var(--color-secondary)] leading-snug">
                    {t.checkboxes.marketingOptional}{" "}
                    <span className="text-[12.5px] text-[var(--color-text-muted)]">
                      {t.checkboxes.optionalTag}
                    </span>
                  </span>
                </label>
              </div>

              {/* Action Buttons (Responsive mobile stacking) */}
              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <button
                  type="button"
                  onClick={handleDecline}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto h-[44px] px-5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] font-medium text-[var(--color-text-muted)] hover:border-black/35 hover:text-[var(--color-secondary)] transition-colors cursor-pointer"
                >
                  {t.actions.decline}
                </button>

                <button
                  type="button"
                  onClick={handleAccept}
                  disabled={!canAccept}
                  className="w-full sm:w-auto h-[44px] px-7 rounded-[10px] bg-[var(--color-action)] text-[14.5px] font-medium text-white hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? t.actions.accepting : t.actions.accept}
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
