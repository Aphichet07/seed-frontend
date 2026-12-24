import { Skeleton } from "@/components/shared/Skeleton";

export default function PdpaConsentLoading() {
  return (
    <div className="min-h-screen w-full bg-[#f8f9fb]">
      <header className="w-full border-b border-[var(--color-border-subtle)]/70 bg-white">
        <div className="mx-auto max-w-[760px] px-4 sm:px-6 h-[64px] flex items-center justify-between">
          <Skeleton className="h-7 w-24 rounded-[8px]" />
          <Skeleton className="h-8 w-20 rounded-[10px]" />
        </div>
      </header>

      <main className="mx-auto max-w-[760px] px-4 sm:px-6 py-6 sm:py-10">
        <div className="rounded-[24px] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-8 space-y-5">
          <div className="space-y-2.5">
            <Skeleton className="h-6 w-52 rounded-[6px]" />
            <Skeleton className="h-8 w-72 max-w-full" />
            <Skeleton className="h-4 w-full max-w-[540px]" />
          </div>
          <Skeleton className="h-[360px] w-full rounded-[16px]" />
          <div className="space-y-2.5">
            <Skeleton className="h-5 w-80 max-w-full" />
            <Skeleton className="h-5 w-72 max-w-full" />
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-2.5">
            <Skeleton className="h-[44px] w-full sm:w-36 rounded-[10px]" />
            <Skeleton className="h-[44px] w-full sm:w-44 rounded-[10px]" />
          </div>
        </div>
      </main>
    </div>
  );
}
