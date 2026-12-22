import { Skeleton } from "@/components/shared/Skeleton";

export default function PdpaConsentLoading() {
  return (
    <div className="min-h-screen w-full bg-[#f8f9fb]">
      {/* Top Bar Skeleton */}
      <header className="w-full border-b border-[var(--color-border-subtle)]/70 bg-white">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between">
          <Skeleton className="h-7 w-24 rounded-[8px]" />
          <Skeleton className="h-8 w-20 rounded-[10px]" />
        </div>
      </header>

      <main className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="rounded-[24px] sm:rounded-[28px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 lg:p-9 space-y-6">
          <div className="pb-6 border-b border-[var(--color-border-subtle)]/70 space-y-3">
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-52 rounded-[6px]" />
              <Skeleton className="h-6 w-36 rounded-[6px]" />
            </div>
            <Skeleton className="h-8 w-80 max-w-full" />
            <Skeleton className="h-4 w-full max-w-[660px]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-2.5">
              <Skeleton className="hidden lg:block h-9 w-full rounded-[9px]" />
              <Skeleton className="hidden lg:block h-9 w-full rounded-[9px]" />
              <Skeleton className="hidden lg:block h-9 w-full rounded-[9px]" />
              <Skeleton className="h-36 w-full rounded-[16px]" />
            </div>
            <div className="lg:col-span-8">
              <Skeleton className="h-[380px] sm:h-[420px] w-full rounded-[16px]" />
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--color-border-subtle)]/70 space-y-3">
            <Skeleton className="h-5 w-80 max-w-full" />
            <Skeleton className="h-5 w-72 max-w-full" />
            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-between gap-2.5">
              <Skeleton className="h-[44px] w-full sm:w-36 rounded-[10px]" />
              <Skeleton className="h-[44px] w-full sm:w-44 rounded-[10px]" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
