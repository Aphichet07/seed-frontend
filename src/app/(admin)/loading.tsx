import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level skeleton for `/admin/*`. Renders inside AdminShell's content
 * column, mirroring the dashboard grid.
 */
export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading admin page" className="space-y-6 lg:space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-10 w-[88px] rounded-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-[128px] rounded-[16px]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <Skeleton className="h-[300px] rounded-[16px] lg:col-span-5" />
        <Skeleton className="h-[300px] rounded-[16px] lg:col-span-7" />
      </div>
      <Skeleton className="h-[320px] rounded-[16px]" />
    </div>
  );
}
