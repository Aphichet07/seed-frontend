import Link from "next/link";
import { AuthStepper } from "@/components/user/auth/shared/AuthStepper";
import type { CreateProjectTranslations } from "@/i18n/user/create-project.translations";
import type { CreateProjectStep } from "@/types/user/create-project";

interface CreateProjectHeaderProps {
  currentStep: CreateProjectStep;
  t: Pick<CreateProjectTranslations, "header" | "stepper">;
}

/**
 * Create Project header: "← Back To Profile" link, page title and the 4-step progress bar.
 * The progress bar reuses the Sign Up AuthStepper (same animation & states).
 */
export function CreateProjectHeader({ currentStep, t }: CreateProjectHeaderProps) {
  return (
    <section aria-labelledby="create-project-title">
      <Link
        href="/profile"
        className="group inline-flex items-center gap-1.5 text-[13px] font-normal text-[var(--color-secondary)] hover:text-[var(--color-action)] transition-colors"
      >
        <img
          src="/assets/auth/icon-arrow-back.svg"
          alt=""
          width={15}
          height={15}
          className="block w-[15px] h-[15px] transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        <span>{t.header.backToProfile}</span>
      </Link>

      <h1
        id="create-project-title"
        className="mt-[20px] text-[26px] sm:text-[30px] font-medium leading-[1.2] text-[var(--color-secondary)]"
      >
        {t.header.title}
      </h1>

      <div className="mt-[20px]">
        <AuthStepper
          currentStep={currentStep}
          labels={t.stepper}
          maxWidthClassName="max-w-[760px]"
          ariaLabel="Create project progress"
        />
      </div>
    </section>
  );
}
