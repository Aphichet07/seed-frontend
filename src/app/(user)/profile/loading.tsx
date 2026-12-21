import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for /profile and /profile/edit.
 */
export default function ProfileLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Profile"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Top Navbar Skeleton */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-4 pb-2 flex items-center justify-center gap-3">
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[820px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <div className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20">
        {/* Profile Banner Skeleton */}
        <Skeleton className="h-[116px] sm:h-[136px] w-full rounded-[24px] sm:rounded-[30px]" />

        {/* Overlapping Avatar + Identity + Stats Card */}
        <div className="px-2 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start gap-5 flex-1">
            <Skeleton className="-mt-[54px] sm:-mt-[64px] h-[108px] w-[108px] sm:h-[134px] sm:w-[134px] rounded-full ring-4 ring-white shrink-0" />
            <div className="pt-4 w-full max-w-[520px] space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-44" />
              </div>
              <Skeleton className="h-4 w-full" />
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </div>
          </div>

          <Skeleton className="lg:mt-4 h-[112px] w-full lg:w-[440px] xl:w-[500px] rounded-[24px] shrink-0" />
        </div>

        {/* Tabs Skeleton */}
        <div className="mt-10 pb-3 border-b border-[var(--color-border-subtle)] flex items-center gap-8">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-20" />
        </div>

        {/* Heading + Form Card Skeleton */}
        <div className="mt-7 space-y-2">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <div className="mt-5 rounded-[24px] sm:rounded-[30px] border border-[var(--color-border-subtle)] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-[72px] w-[72px] rounded-full shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-9 w-36 rounded-[10px]" />
              <Skeleton className="h-3.5 w-48" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-[66px] rounded-[10px]" />
            <Skeleton className="h-[66px] rounded-[10px]" />
            <Skeleton className="h-[66px] rounded-[10px]" />
          </div>
          <Skeleton className="h-[110px] w-full rounded-[10px]" />
          <div className="flex justify-end">
            <Skeleton className="h-[42px] w-[203px] rounded-[10px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
