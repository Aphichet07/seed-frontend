import Link from "next/link";
import type { ActiveProjectDto } from "@/types/user/landing";

interface ActiveProjectTierCardProps {
  project: ActiveProjectDto;
  fundingLabel: string;
  goalLabel: string;
}

/**
 * Reusable active project micro-funding card matching Figma node 324:518.
 */
export function ActiveProjectTierCard({
  project,
  fundingLabel,
  goalLabel,
}: ActiveProjectTierCardProps) {
  const clampedPercent = Math.max(0, Math.min(100, project.fundingPercentage));

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex items-center gap-[12px] rounded-[15px] border-[0.5px] border-[var(--color-border-subtle)] bg-white p-[8px] pr-[14px] hover:border-[var(--color-action)]/50 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300"
    >
      <div className="h-[79px] w-[113px] shrink-0 overflow-hidden rounded-[10px]">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] [:lang(th)_&]:text-[12px] font-medium leading-[1.28] [:lang(th)_&]:leading-[1.38] text-[var(--color-secondary)] line-clamp-2">
          {project.title}
        </p>

        <p className="mt-[8px] text-[10px] [:lang(th)_&]:text-[11px] font-normal [:lang(th)_&]:font-bold text-[var(--color-secondary)]">
          {fundingLabel} {clampedPercent}%
        </p>

        <div className="mt-[2px] flex items-center justify-between text-[8px] [:lang(th)_&]:text-[10px] font-normal text-[var(--color-secondary)] [:lang(th)_&]:text-[var(--color-text-muted)] tabular-nums">
          <span>{project.currentFundingThb.toLocaleString()} THB</span>
          <span>
            {goalLabel} {project.goalFundingThb.toLocaleString()} THB
          </span>
        </div>

        <div className="mt-[5px] h-[4px] w-full overflow-hidden rounded-[10px] border-[0.5px] border-[var(--color-border-subtle)] bg-white">
          <div
            className="h-full rounded-[10px] bg-[var(--color-brand-green)] transition-all duration-700"
            style={{ width: `${clampedPercent}%` }}
          />
        </div>
      </div>
    </Link>
  );
}
