import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for /signup/interests matching the split-flex
 * Category List (left) + Editorial Bento Showcase (right) layout.
 */
export default function InterestsLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Interests"
      className="min-h-screen w-full flex bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Left Visual Collage Skeleton (Desktop) */}
      <div className="hidden lg:block w-[420px] xl:w-[520px] shrink-0 p-6">
        <Skeleton className="h-full min-h-[680px] w-full rounded-[28px]" />
      </div>

      {/* Right Content Skeleton */}
      <main className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-8 lg:px-10 xl:px-14 pt-3.5 sm:pt-[20px] pb-4 sm:pb-5 min-h-screen">
        <div className="mx-auto w-full max-w-[860px] flex flex-col flex-1">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>

          {/* Stepper */}
          <div className="mt-3 flex items-center justify-center gap-6">
            <Skeleton className="h-8 w-28 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>

          {/* Tab */}
          <div className="mt-3 pb-2 border-b border-[var(--color-border-subtle)]">
            <Skeleton className="h-6 w-24" />
          </div>

          {/* Verified Pill + Heading */}
          <div className="mt-3 flex justify-end">
            <Skeleton className="h-7 w-56 rounded-full" />
          </div>
          <Skeleton className="mt-2 h-6 w-72" />
          <Skeleton className="mt-1.5 h-4 w-96 max-w-full" />

          {/* Split Flex Categories + Bento Showcase */}
          <div className="mt-4 flex flex-col lg:flex-row gap-4 lg:h-[430px]">
            <div className="w-full lg:w-[285px] xl:w-[305px] shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-3 lg:h-full">
              <Skeleton className="h-[96px] lg:h-auto lg:flex-1 rounded-[14px]" />
              <Skeleton className="h-[96px] lg:h-auto lg:flex-1 rounded-[14px]" />
              <Skeleton className="h-[96px] lg:h-auto lg:flex-1 rounded-[14px]" />
              <Skeleton className="h-[96px] lg:h-auto lg:flex-1 rounded-[14px]" />
            </div>

            <div className="flex-1 min-w-0 rounded-[16px] border border-[var(--color-border-subtle)]/60 p-4 flex flex-col h-[340px] sm:h-[380px] lg:h-full">
              <div className="grid grid-cols-12 grid-rows-2 gap-2.5 flex-1">
                <Skeleton className="col-span-12 sm:col-span-7 row-span-1 sm:row-span-2 rounded-[12px] h-full" />
                <Skeleton className="col-span-6 sm:col-span-5 row-span-1 rounded-[12px] h-full" />
                <Skeleton className="col-span-6 sm:col-span-5 row-span-1 rounded-[12px] h-full" />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Skeleton className="mt-4 h-[44px] w-full rounded-[10px]" />
        </div>
      </main>
    </div>
  );
}
