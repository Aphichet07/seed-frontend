import { Skeleton } from "@/components/shared/Skeleton";

export default function SupporterProfileLoading() {
  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip">
      <div className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-6">
        <Skeleton className="h-[190px] w-full rounded-[24px]" />
        <div className="flex flex-col lg:flex-row justify-between gap-6">
          <div className="flex items-start gap-5">
            <Skeleton className="h-[120px] w-[120px] rounded-full shrink-0" />
            <div className="space-y-2.5 pt-2">
              <Skeleton className="h-6 w-48 rounded-[6px]" />
              <Skeleton className="h-4 w-64 rounded-[6px]" />
              <Skeleton className="h-4 w-80 rounded-[6px]" />
            </div>
          </div>
          <Skeleton className="h-[112px] w-full lg:w-[460px] rounded-[24px]" />
        </div>
        <Skeleton className="h-10 w-full rounded-[8px]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((idx) => (
            <Skeleton key={idx} className="h-[340px] w-full rounded-[10px]" />
          ))}
        </div>
      </div>
    </div>
  );
}
