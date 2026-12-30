import { Skeleton } from "@/components/shared/Skeleton";

export default function PublicStudentProfileLoading() {
  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip">
      <div className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32 rounded-[6px]" />
          <Skeleton className="h-9 w-32 rounded-[9px]" />
        </div>
        <Skeleton className="h-[260px] w-full rounded-[24px]" />
        <Skeleton className="h-7 w-56 rounded-[8px]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-[10px] border border-[var(--color-border-subtle)] bg-white overflow-hidden"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-5 w-24 rounded-[6px]" />
                <Skeleton className="h-5 w-4/5 rounded-[6px]" />
                <Skeleton className="h-4 w-full rounded-[6px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
