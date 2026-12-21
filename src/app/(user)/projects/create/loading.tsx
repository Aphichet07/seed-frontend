import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for /projects/create matching the 4-step Figma wizard.
 */
export default function CreateProjectLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Create Project"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Top Navbar Skeleton */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-4 pb-2 flex items-center justify-center gap-3">
        <div className="hidden sm:block w-[98px] shrink-0" />
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-4 h-9 w-56" />

        {/* 4-Step Stepper Skeleton */}
        <div className="mt-8 max-w-[920px] mx-auto grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex flex-col items-center gap-2">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          ))}
        </div>

        {/* Main Card Skeleton */}
        <div className="mt-8 rounded-[24px] sm:rounded-[30px] border border-[var(--color-border-subtle)] p-6 sm:p-10 space-y-6">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-[210px] w-full rounded-[20px]" />
          <Skeleton className="h-[68px] w-full rounded-[10px]" />
          <Skeleton className="h-[68px] w-full rounded-[10px]" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-[68px] rounded-[10px]" />
            <Skeleton className="h-[68px] rounded-[10px]" />
            <Skeleton className="h-[68px] rounded-[10px]" />
          </div>
          <div className="flex justify-end">
            <Skeleton className="h-[42px] w-56 rounded-[10px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
