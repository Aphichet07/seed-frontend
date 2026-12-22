"use client";

import { useEffect, useState } from "react";
import { AppNavbar } from "@/components/user/app-shell/AppNavbar";
import { CREATE_PROJECT_TRANSLATIONS } from "@/i18n/user/create-project.translations";
import type { SupportedLocale } from "@/types/shared";
import type {
  CreateProjectBasicInfoDraft,
  CreateProjectStep,
} from "@/types/user/create-project";
import { BasicInfoStep } from "./BasicInfoStep";
import { CreateProjectHeader } from "./CreateProjectHeader";

const LOCALE_STORAGE_KEY = "seeds_locale";

const EMPTY_BASIC_INFO: CreateProjectBasicInfoDraft = {
  bannerFile: null,
  bannerPreviewUrl: null,
  projectName: "",
  hook: "",
  categoryId: "science-tech",
};

/**
 * Client orchestrator for /profile/createproject.
 * Holds locale, current step and the step 1 draft.
 * Steps 2–4 show a placeholder until their designs are ready.
 */
export function CreateProjectPageClient() {
  const [locale, setLocale] = useState<SupportedLocale>("EN");
  const [step, setStep] = useState<CreateProjectStep>(1);
  const [basicInfo, setBasicInfo] =
    useState<CreateProjectBasicInfoDraft>(EMPTY_BASIC_INFO);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "EN" || saved === "TH") {
        setLocale(saved);
        document.documentElement.lang = saved.toLowerCase();
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale.toLowerCase();
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors
    }
  };

  const goToStep = (nextStep: CreateProjectStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const t = CREATE_PROJECT_TRANSLATIONS[locale];

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] text-[var(--color-secondary)]">
      <AppNavbar
        activeRoute="profile"
        locale={locale}
        onLocaleChange={handleLocaleChange}
        labels={t.nav}
      />

      <main className="w-full px-5 sm:px-8 lg:px-[60px] pt-[24px] pb-20">
        <div className="mx-auto max-w-[1320px]">
          {/* 1. Header: Back link + Title + 4-step progress */}
          <CreateProjectHeader currentStep={step} t={t} />

          {/* 2. Step content card */}
          <section className="mt-[28px] rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] px-5 sm:px-[40px] py-6 sm:py-[36px]">
            {step === 1 ? (
              <BasicInfoStep
                draft={basicInfo}
                onDraftChange={setBasicInfo}
                onNext={() => goToStep(2)}
                t={t.basicInfo}
                categoryLabels={t.categories}
              />
            ) : (
              <div className="py-12 text-center animate-fade-in-slide">
                <h2 className="text-[18px] sm:text-[20px] font-medium text-[var(--color-secondary)]">
                  {t.comingSoon.title}
                </h2>
                <p className="mt-1.5 text-[14px] text-[var(--color-text-muted)]">
                  {t.comingSoon.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="mt-5 inline-flex items-center justify-center h-[42px] px-5 rounded-[10px] border border-[var(--color-border-subtle)] text-[14px] font-medium text-[var(--color-secondary)] hover:border-[var(--color-action)] hover:text-[var(--color-action)] transition-colors cursor-pointer"
                >
                  {t.comingSoon.backButton}
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
