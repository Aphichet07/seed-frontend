import type { ExploreTranslations } from "@/i18n/user/explore.translations";
import { getCategoryColor } from "@/styles/design-tokens";
import type { ProjectSummaryDto } from "@/types/user/explore";

interface ProjectCardProps {
  project: ProjectSummaryDto;
  t: ExploreTranslations;
}

/**
 * Project card. (Skeleton — layout blocks only; final styling comes later.)
 * Left: thumbnail slot. Right: category, title, description, team, funding, engagement.
 */
export function ProjectCard({ project, t }: ProjectCardProps) {
  return (
    <article className="flex flex-col sm:flex-row gap-[16px] sm:gap-[20px] rounded-[12px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] p-[14px] cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_32px_-14px_rgba(29,108,226,0.25)]">
      {/* Thumbnail slot */}
      <div className="w-full sm:w-[46%] shrink-0 aspect-[4/3] rounded-[8px] border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-border-subtle)]/30" />

      {/* Content blocks */}
      <div className="min-w-0 flex-1 flex flex-col gap-[8px]">
        <p
          className="text-[13px] font-normal"
          style={{ color: getCategoryColor(project.disciplineId) }}
        >
          {t.disciplines[project.disciplineId]}
        </p>
        <h3 className="text-[17px] font-medium leading-[1.25] text-[var(--color-secondary)] line-clamp-2">
          {project.title}
        </h3>
        <div className="h-[34px] rounded-[4px] bg-[var(--color-border-subtle)]/40" />
        <div className="h-[12px] w-2/3 rounded-[4px] bg-[var(--color-border-subtle)]/40" />
        <div className="h-[24px] rounded-[4px] bg-[var(--color-border-subtle)]/40" />
        <div className="mt-auto h-[14px] w-1/2 rounded-[4px] bg-[var(--color-border-subtle)]/40" />
      </div>
    </article>
  );
}
