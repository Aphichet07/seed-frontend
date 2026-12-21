import type { ExploreTranslations } from "@/i18n/user/explore.translations";

interface ProjectSearchBarProps {
  t: ExploreTranslations["search"];
}

/**
 * Search input + "Search" button. (Skeleton — no search logic yet.)
 */
export function ProjectSearchBar({ t }: ProjectSearchBarProps) {
  return (
    <form role="search" className="flex items-center gap-[10px]">
      <label className="relative flex-1">
        <span className="sr-only">{t.placeholder}</span>
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-[18px] top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder={t.placeholder}
          className="w-full h-[52px] rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] pl-[52px] pr-4 text-[15px] text-[var(--color-secondary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-action)]"
        />
      </label>

      <button
        type="button"
        className="h-[52px] w-[120px] sm:w-[220px] shrink-0 rounded-[10px] bg-[var(--color-action)] text-[16px] font-normal text-[var(--color-primary)] hover:bg-[var(--color-action-hover)] transition-colors cursor-pointer"
      >
        {t.button}
      </button>
    </form>
  );
}
