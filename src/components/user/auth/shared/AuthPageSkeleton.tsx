import { Skeleton } from "@/components/shared/Skeleton";

interface AuthPageSkeletonProps {
  showStepper?: boolean;
}

/**
 * Shared split-screen Skeleton Loader for /login and /signup/* routes.
 */
export function AuthPageSkeleton({
  showStepper = false,
}: AuthPageSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-screen w-full flex bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Left Banner Skeleton (Desktop) */}
      <div className="hidden lg:block lg:w-[33%] lg:min-w-[300px] lg:max-w-[434px] shrink-0 min-h-[100dvh] bg-neutral-950 p-3.5">
        <div className="grid grid-cols-12 gap-3 h-full opacity-35">
          <div className="col-span-5 flex flex-col gap-3">
            <Skeleton className="h-[210px] rounded-[20px] bg-white/10" />
            <Skeleton className="h-[240px] rounded-[24px] bg-white/10" />
            <Skeleton className="h-[220px] rounded-[24px] bg-white/10" />
          </div>
          <div className="col-span-7 flex flex-col gap-3">
            <Skeleton className="h-[245px] rounded-[28px] bg-white/10" />
            <Skeleton className="h-[230px] rounded-[28px] bg-white/10" />
            <Skeleton className="h-[240px] rounded-[28px] bg-white/10" />
          </div>
        </div>
      </div>

      {/* Right Form Skeleton */}
      <div className="flex-1 min-w-0 w-full flex flex-col px-4 sm:px-10 lg:px-16 xl:px-[132px] pt-5 sm:pt-[55px] pb-10">
        <div className="mx-auto w-full max-w-[738px] flex flex-col flex-1">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-[43px] w-[96px] rounded-full" />
          </div>

          {/* Optional Stepper */}
          {showStepper && (
            <div className="mx-auto mt-6 w-full max-w-[460px] grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2">
                <Skeleton className="h-[34px] w-[34px] rounded-full" />
                <Skeleton className="h-3 w-20" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <Skeleton className="h-[34px] w-[34px] rounded-full" />
                <Skeleton className="h-3 w-20" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <Skeleton className="h-[34px] w-[34px] rounded-full" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          )}

          {/* Mode Tabs */}
          <div className="mt-8 flex items-center gap-8 pb-3.5 border-b border-[var(--color-border-subtle)]">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-44" />
          </div>

          {/* Form Header + Inputs */}
          <div className="mt-8 space-y-6">
            <div className="space-y-2.5">
              <Skeleton className="h-7 w-64" />
              <Skeleton className="h-4 w-80 max-w-full" />
            </div>

            <Skeleton className="h-[48px] w-full rounded-[10px]" />

            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-[45px] w-full rounded-[10px]" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-[45px] w-full rounded-[10px]" />
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-auto pt-10 space-y-3">
            <Skeleton className="h-[48px] w-full rounded-[10px]" />
            <Skeleton className="h-3.5 w-64" />
          </div>
        </div>
      </div>
    </div>
  );
}
