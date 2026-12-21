import Link from "next/link";
import { LanguageSwitcher } from "@/components/user/shared/LanguageSwitcher";
import type { SupportedLocale } from "@/types/shared";

interface AuthTopBarProps {
  backHref?: string;
  backLabel: string;
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

/**
 * Top bar for Auth pages: "← Back" link + EN/TH language switcher pill.
 * Matches Figma nodes 411:239 and 411:937.
 */
export function AuthTopBar({
  backHref = "/",
  backLabel,
  locale,
  onLocaleChange,
}: AuthTopBarProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <Link
        href={backHref}
        className="group inline-flex items-center gap-2 text-[15px] font-normal text-[var(--color-secondary)] hover:text-[var(--color-action)] transition-colors"
      >
        <img
          src="/assets/auth/icon-arrow-back.svg"
          alt=""
          width={19}
          height={19}
          className="block w-[19px] h-[19px] transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        <span>{backLabel}</span>
      </Link>

      <LanguageSwitcher locale={locale} onLocaleChange={onLocaleChange} />
    </div>
  );
}
