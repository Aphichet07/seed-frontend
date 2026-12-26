import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/explore`.
 */
export default function ExploreLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Explore"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Top Navbar Placeholder */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
        <div className="hidden sm:block w-[98px] shrink-0" />
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20 space-y-6">
        {/* Hero Banner Skeleton */}
        <Skeleton className="h-[320px] sm:h-[390px] w-full rounded-[14px]" />

        {/* Search & Filters Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <Skeleton className="h-[44px] flex-1 rounded-[11px]" />
            <Skeleton className="h-[44px] w-full sm:w-[178px] rounded-[11px]" />
            <Skeleton className="h-[44px] w-full sm:w-[168px] rounded-[11px]" />
          </div>
          <div className="flex items-center gap-2 overflow-hidden">
            {[0, 1, 2, 3, 4].map((idx) => (
              <Skeleton
                key={idx}
                className="h-[36px] w-[112px] shrink-0 rounded-[9px]"
              />
            ))}
          </div>
        </div>

        {/* 6-Card Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className="rounded-[10px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-20 rounded-[6px]" />
                  <Skeleton className="h-5 w-16 rounded-[6px]" />
                </div>
                <Skeleton className="h-5 w-4/5 rounded-[6px]" />
                <Skeleton className="h-4 w-full rounded-[6px]" />
                <Skeleton className="h-2 w-full rounded-full" />
                <div className="flex items-center justify-between pt-2">
                  <Skeleton className="h-4 w-28 rounded-[6px]" />
                  <Skeleton className="h-4 w-16 rounded-[6px]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
