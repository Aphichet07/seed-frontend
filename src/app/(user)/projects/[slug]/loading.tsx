import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/projects/[slug]`.
 */
export default function ProjectDetailLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Project"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
        <div className="hidden sm:block w-[98px] shrink-0" />
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-20 space-y-6">
        {/* Top Back + Action Bar */}
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-32" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-[36px] w-[84px] rounded-[9px]" />
            <Skeleton className="h-[36px] w-[108px] rounded-[9px]" />
          </div>
        </div>

        {/* Hero Gallery Box */}
        <Skeleton className="h-[280px] sm:h-[420px] w-full rounded-[24px]" />

        {/* Two-Column Body (8/4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-24 rounded-[6px]" />
              <Skeleton className="h-6 w-20 rounded-[6px]" />
            </div>
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-5 w-full max-w-[560px]" />
            <div className="pt-4 space-y-2.5">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="pt-4 space-y-3">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-[140px] w-full rounded-[16px]" />
              <Skeleton className="h-[140px] w-full rounded-[16px]" />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <Skeleton className="h-[190px] w-full rounded-[18px]" />
            <Skeleton className="h-[220px] w-full rounded-[18px]" />
            <Skeleton className="h-[160px] w-full rounded-[18px]" />
          </div>
        </div>
      </main>
    </div>
  );
}
