import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for /explore (matches AppNavbar + Explore layout).
 */
export default function ExploreLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Explore"
      className="min-h-screen w-full bg-[var(--color-primary)]"
    >
      {/* Navbar Skeleton */}
      <div className="w-full mt-3 lg:mt-[24px] px-5 sm:px-8 lg:px-[60px] pt-3 sm:pt-4 pb-2">
        <div className="mx-auto max-w-[1320px] flex items-center justify-between gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          <div className="hidden sm:block" />
          <Skeleton className="h-[50px] w-[300px] sm:w-[520px] rounded-full" />
          <div className="flex justify-end">
            <Skeleton className="h-[43px] w-[96px] rounded-full" />
          </div>
        </div>
      </div>

      <div className="w-full px-5 sm:px-8 lg:px-[60px] pt-[24px] pb-20">
        <div className="mx-auto max-w-[1320px]">
          {/* Hero Banner Skeleton */}
          <Skeleton className="h-[340px] sm:h-[310px] w-full rounded-[28px]" />

          {/* Search + Filters Skeleton */}
          <div className="mt-[24px] flex gap-[10px]">
            <Skeleton className="h-[52px] flex-1" />
            <Skeleton className="h-[52px] w-[120px] sm:w-[220px]" />
          </div>
          <div className="mt-[16px] flex flex-wrap gap-[10px]">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-[40px] w-[150px] sm:w-[175px] rounded-[8px]" />
            ))}
          </div>

          {/* Project Grid Skeleton */}
          <Skeleton className="mt-[48px] h-[20px] w-[160px]" />
          <div className="mt-[16px] grid grid-cols-1 lg:grid-cols-2 gap-[24px] lg:gap-[32px]">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-[240px] rounded-[12px]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
