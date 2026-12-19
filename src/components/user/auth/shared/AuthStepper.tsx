interface AuthStepperProps {
  currentStep: 1 | 2 | 3;
  labels: {
    step1: string;
    step2: string;
    step3: string;
  };
}

/**
 * 3-step onboarding progress stepper matching Figma node 411:349 - 411:364.
 * Fully responsive from 320px mobile to desktop.
 */
export function AuthStepper({ currentStep, labels }: AuthStepperProps) {
  const steps = [
    { number: 1 as const, label: labels.step1 },
    { number: 2 as const, label: labels.step2 },
    { number: 3 as const, label: labels.step3 },
  ];

  const progressWidth =
    currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%";

  return (
    <div
      aria-label="Sign up progress"
      className="mx-auto w-full max-w-[460px] pt-1 pb-1"
    >
      <div className="relative">
        {/* Background horizontal track centered between Step 1 and Step 3 */}
        <div className="absolute left-[16.67%] right-[16.67%] top-[14px] sm:top-[16px] h-[3px] sm:h-[4px] rounded-full bg-[var(--color-border-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--color-action)] transition-all duration-500"
            style={{ width: progressWidth }}
          />
        </div>

        {/* Step Nodes */}
        <div className="relative grid grid-cols-3 gap-1">
          {steps.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;
            const isHighlighted = isCompleted || isActive;

            return (
              <div
                key={step.number}
                className="flex flex-col items-center text-center px-0.5 sm:px-1"
              >
                <div
                  className={`relative z-10 flex h-[30px] w-[30px] sm:h-[34px] sm:w-[34px] items-center justify-center rounded-full text-[11px] sm:text-[12px] font-medium transition-all duration-300 ${
                    isHighlighted
                      ? "bg-[var(--color-action)] text-white shadow-[0_6px_16px_-4px_rgba(29,108,226,0.55)]"
                      : "bg-[var(--color-border-subtle)] text-white"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      width="13"
                      height="13"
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
                </div>

                <span
                  className={`mt-1.5 sm:mt-2 text-[10.5px] sm:text-[12px] leading-tight max-w-[100px] sm:max-w-[120px] break-words ${
                    isActive
                      ? "font-medium text-[var(--color-action)]"
                      : "font-normal text-black/50"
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
