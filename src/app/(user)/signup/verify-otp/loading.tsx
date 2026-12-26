import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Responsive Skeleton Loading UI for `/signup/verify-otp`.
 */
export default function VerifyOtpLoading() {
  return (
    <div
      role="status"
      aria-label="Loading OTP Verification"
      className="min-h-screen w-full bg-[var(--color-primary)] flex items-center justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-[1040px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <Skeleton className="h-8 w-36 rounded-full" />
          <Skeleton className="h-8 w-60" />
          <Skeleton className="h-4 w-72" />
          <div className="grid grid-cols-6 gap-2.5 pt-2 max-w-[360px]">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-[54px] w-full rounded-[12px]" />
            ))}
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
