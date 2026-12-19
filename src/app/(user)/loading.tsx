import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for the User Landing Page (/).
 */
export default function LandingLoading() {
  return (
    <div
      role="status"
      aria-label="Loading SEEDS"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Navbar Skeleton */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-4 pb-2 flex items-center justify-center gap-3">
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[820px] rounded-full" />
        <Skeleton className="hidden sm:block h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      {/* Hero Section Skeleton */}
      <div className="mx-auto max-w-[1215px] px-5 sm:px-10 lg:px-0 pt-10 sm:pt-16 pb-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-6 space-y-5">
          <Skeleton className="h-8 w-72 max-w-full rounded-full" />
          <div className="space-y-3">
            <Skeleton className="h-11 w-[90%]" />
            <Skeleton className="h-11 w-[82%]" />
            <Skeleton className="h-11 w-[48%]" />
          </div>
          <div className="space-y-2.5 pt-2">
            <Skeleton className="h-5 w-[92%]" />
            <Skeleton className="h-5 w-[76%]" />
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            <Skeleton className="h-[48px] w-[220px] rounded-full" />
            <Skeleton className="h-[48px] w-[170px] rounded-full" />
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <Skeleton className="h-[460px] sm:h-[540px] w-full max-w-[490px] rounded-[24px]" />
        </div>
      </div>

      {/* Impact Metrics Skeleton */}
      <div className="mx-auto max-w-[1215px] px-5 sm:px-10 lg:px-0 pb-16">
        <div className="rounded-[28px] border border-[var(--color-border-subtle)]/70 p-6 sm:p-8">
          <Skeleton className="h-5 w-72 max-w-full" />
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="space-y-2.5 p-4 rounded-[18px] border border-black/[0.04]">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3.5 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proof Showcase 2-Card Skeleton */}
      <div className="w-full bg-[#f8f9fc] py-16 px-5 sm:px-10 lg:px-[132px]">
        <div className="mx-auto max-w-[1215px]">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="mt-3 h-9 w-80 max-w-full" />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Skeleton className="lg:col-span-4 h-[380px] rounded-[24px]" />
            <Skeleton className="lg:col-span-8 h-[460px] rounded-[24px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
