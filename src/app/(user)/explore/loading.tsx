import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/explore`.
 */
export default function ExploreLoading() {
  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)]">
      {/* Top Navbar Placeholder */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2">
        <div className="mx-auto max-w-[740px]">
          <Skeleton className="h-[58px] sm:h-[64px] w-full rounded-full" />
        </div>
      </div>

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-6">
        {/* Header */}
        <div className="space-y-2.5">
          <Skeleton className="h-9 w-64 sm:w-80 rounded-[10px]" />
          <Skeleton className="h-5 w-full max-w-[480px] rounded-[8px]" />
        </div>

        {/* Search & Filters Bar */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <Skeleton className="h-[44px] flex-1 rounded-[12px]" />
            <Skeleton className="h-[44px] w-full sm:w-[170px] rounded-[12px]" />
            <Skeleton className="h-[44px] w-full sm:w-[150px] rounded-[12px]" />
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
              className="rounded-[18px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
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
