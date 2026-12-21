import { Skeleton } from "@/components/shared/Skeleton";

export default function ProjectDetailLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Project"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-4 pb-2 flex items-center justify-center gap-3">
        <div className="hidden sm:block w-[98px] shrink-0" />
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-6">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-[360px] w-full rounded-[24px]" />
        <Skeleton className="h-9 w-80" />
        <Skeleton className="h-5 w-full max-w-[540px]" />
      </div>
    </div>
  );
}
