import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/signup/profile-setup`.
 */
export default function ProfileSetupLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Profile Setup"
      className="min-h-screen w-full bg-[var(--color-primary)] flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-[1040px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <Skeleton className="h-8 w-36 rounded-full" />
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80" />
          <div className="space-y-3.5 pt-2">
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[44px] w-full rounded-[10px]" />
            <Skeleton className="h-[96px] w-full rounded-[10px]" />
          </div>
          <Skeleton className="h-[46px] w-full rounded-[10px]" />
        </div>
        <div className="hidden lg:block lg:col-span-6">
          <Skeleton className="h-[520px] w-full rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}
