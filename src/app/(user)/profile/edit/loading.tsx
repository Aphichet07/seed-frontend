import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/profile/edit`.
 */
export default function ProfileEditLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Profile Settings"
      className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip"
    >
      {/* Navbar Placeholder */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-2 flex items-center justify-center gap-3">
        <div className="hidden sm:block w-[98px] shrink-0" />
        <Skeleton className="h-[58px] sm:h-[64px] w-full max-w-[740px] rounded-full" />
        <Skeleton className="hidden sm:block h-[54px] sm:h-[60px] w-[98px] rounded-full shrink-0" />
      </div>

      <main className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-20 space-y-6">
        {/* Profile Header Card Skeleton */}
        <Skeleton className="h-[220px] sm:h-[240px] w-full rounded-[24px]" />

        {/* Tabs Bar Skeleton */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-[40px] w-[124px] rounded-[10px]" />
          <Skeleton className="h-[40px] w-[124px] rounded-[10px]" />
          <Skeleton className="h-[40px] w-[112px] rounded-[10px]" />
        </div>

        {/* Edit Profile Form Skeleton */}
        <div className="rounded-[22px] border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8 space-y-5">
          <Skeleton className="h-6 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
          </div>
          <Skeleton className="h-[100px] w-full rounded-[10px]" />
          <div className="flex justify-end gap-2.5 pt-2">
            <Skeleton className="h-[42px] w-[110px] rounded-[10px]" />
            <Skeleton className="h-[42px] w-[140px] rounded-[10px]" />
          </div>
        </div>
      </main>
    </div>
  );
}
