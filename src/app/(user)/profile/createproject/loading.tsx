import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for /profile/createproject
 * (overrides the Profile skeleton from the parent folder).
 */
export default function CreateProjectLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Create Project"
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
          <Skeleton className="h-[16px] w-[120px]" />
          <Skeleton className="mt-[20px] h-[34px] w-[220px]" />
          <Skeleton className="mt-[20px] mx-auto h-[56px] w-full max-w-[760px]" />
          <Skeleton className="mt-[28px] h-[560px] w-full rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}
