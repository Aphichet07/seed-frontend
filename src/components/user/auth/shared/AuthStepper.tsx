interface AuthStepperProps {
  /** 1-based index of the current step */
  currentStep: number;
  /**
   * Step labels keyed step1, step2, step3, ... — the number of keys sets the number of steps.
   * Sign up passes 3 steps; Create Project passes 4.
   */
  labels: Record<`step${number}`, string>;
  /** Tailwind max-width class for the whole stepper (default fits the sign up column) */
  maxWidthClassName?: string;
  ariaLabel?: string;
}

/**
 * Onboarding progress stepper matching Figma node 411:349 - 411:364.
 * Works for any number of steps; fully responsive from 320px mobile to desktop.
 * Used by Sign Up (3 steps) and Create Project (4 steps).
 */
export function AuthStepper({
  currentStep,
  labels,
  maxWidthClassName = "max-w-[460px]",
  ariaLabel = "Sign up progress",
}: AuthStepperProps) {
  const steps = Object.entries(labels)
    .map(([key, label]) => ({ number: Number(key.replace("step", "")), label }))
    .sort((a, b) => a.number - b.number);

  const stepCount = steps.length;
  // Track runs from the centre of the first node to the centre of the last node
  const trackInsetPercent = 50 / stepCount;
  const progressPercent =
    stepCount > 1
      ? (Math.min(Math.max(currentStep, 1), stepCount) - 1) / (stepCount - 1)
      : 0;

  return (
    <div
      aria-label={ariaLabel}
      className={`mx-auto w-full ${maxWidthClassName} pt-1 pb-1`}
    >
      <div className="relative">
        {/* Background horizontal track centered between the first and last step */}
        <div
          className="absolute top-[14px] sm:top-[16px] h-[3px] sm:h-[4px] rounded-full bg-[var(--color-border-subtle)] overflow-hidden"
          style={{
            left: `${trackInsetPercent}%`,
            right: `${trackInsetPercent}%`,
          }}
        >
          <div
            className="h-full rounded-full bg-[var(--color-action)] transition-all duration-500"
            style={{ width: `${progressPercent * 100}%` }}
          />
        </div>

        {/* Step Nodes */}
        <div
          className="relative grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${stepCount}, minmax(0, 1fr))`,
          }}
        >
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
