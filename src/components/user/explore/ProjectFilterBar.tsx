import type { ExploreTranslations } from "@/i18n/user/explore.translations";

interface ProjectFilterBarProps {
  t: ExploreTranslations["filters"];
}

/**
 * Filter dropdown pills. (Skeleton — dropdowns not wired yet.)
 */
export function ProjectFilterBar({ t }: ProjectFilterBarProps) {
  const filters = [t.sortBy, t.category, t.fundingRange, t.fundingStatus];

  return (
    <div className="flex flex-wrap items-center gap-[10px]">
      {filters.map((label) => (
        <button
          key={label}
          type="button"
          className="flex items-center justify-center gap-2 h-[40px] min-w-[150px] sm:w-[175px] px-4 rounded-[8px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] text-[14px] font-normal text-[var(--color-secondary)] cursor-pointer"
        >
          <span>{label}</span>
          <img
            src="/assets/landing/icon-chevron-down.svg"
            alt=""
            width={8}
            height={8}
            className="block w-[8px] h-[8px]"
          />
        </button>
      ))}
    </div>
  );
}
