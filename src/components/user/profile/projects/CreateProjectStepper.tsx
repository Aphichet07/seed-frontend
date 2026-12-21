"use client";

import type { CreateProjectTranslations } from "@/i18n/user/create-project.translations";

interface CreateProjectStepperProps {
  currentStep: 1 | 2 | 3 | 4;
  labels: CreateProjectTranslations["steps"];
  onStepClick?: (step: 1 | 2 | 3 | 4) => void;
}

/**
 * 4-Step Progress Stepper matching Figma Mockup - Create (nodes 260:254 & 263:327).
 */
export function CreateProjectStepper({
  currentStep,
  labels,
  onStepClick,
}: CreateProjectStepperProps) {
  const steps: { number: 1 | 2 | 3 | 4; label: string }[] = [
    { number: 1, label: labels.step1 },
    { number: 2, label: labels.step2 },
    { number: 3, label: labels.step3 },
    { number: 4, label: labels.step4 },
  ];

  // Rail spans strictly from center of Step 1 (12.5%) to center of Step 4 (87.5%)
  // Blue fill stops cleanly at the exact center of the current step circle
  const progressPercent = ((currentStep - 1) / 3) * 100;

  return (
    <div className="w-full max-w-[920px] mx-auto pt-2 pb-4">
      <div className="relative">
        {/* Background Rail strictly between Step 1 and Step 4 centers */}
        <div
          aria-hidden="true"
          className="absolute left-[12.5%] right-[12.5%] top-[20px] h-[3px] rounded-full bg-[#e5e7eb] overflow-hidden"
        >
          {/* Active Blue Fill Rail stopping right at the current circle */}
          <div
            className="h-full rounded-full bg-[var(--color-action)] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Nodes */}
        <div className="relative z-10 grid grid-cols-4 gap-2">
          {steps.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;
            const isClickable = Boolean(onStepClick && step.number < currentStep);

            return (
              <div
                key={step.number}
                className="flex flex-col items-center text-center"
              >
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && onStepClick?.(step.number)}
                  className={`flex h-[40px] w-[40px] items-center justify-center rounded-full text-[15px] font-medium transition-all duration-300 ${
                    isActive || isCompleted
                      ? "bg-[var(--color-action)] text-white shadow-[0_6px_16px_-4px_rgba(29,108,226,0.5)]"
                      : "bg-[#d9d9d9] text-white"
                  } ${isClickable ? "cursor-pointer hover:scale-105" : "cursor-default"}`}
                >
                  {isCompleted ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.number
                  )}
                </button>
                <span
                  className={`mt-2.5 text-[11px] sm:text-[13px] leading-snug max-w-[160px] transition-colors ${
                    isActive
                      ? "font-medium text-[var(--color-secondary)]"
                      : isCompleted
                        ? "font-normal text-black/75"
                        : "font-normal text-[var(--color-text-muted)]"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
