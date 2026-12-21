import type { ExploreTranslations } from "@/i18n/user/explore.translations";
import type { ProjectSummaryDto } from "@/types/user/explore";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: ProjectSummaryDto[];
  totalProjects: number;
  t: ExploreTranslations;
}

/**
 * "Found N Project list" heading + 2-column project card grid.
 */
export function ProjectGrid({ projects, totalProjects, t }: ProjectGridProps) {
  return (
    <section aria-label={t.results.foundSuffix}>
      <p className="text-[15px] font-normal text-[var(--color-secondary)]">
        {t.results.foundPrefix}{" "}
        <span className="text-[var(--color-action)]">{totalProjects}</span>{" "}
        {t.results.foundSuffix}
      </p>

      <div className="mt-[16px] grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px]">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} t={t} />
        ))}
      </div>
    </section>
  );
}
