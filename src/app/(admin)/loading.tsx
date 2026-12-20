import { Skeleton } from "@/components/shared/Skeleton";

/**
 * Route-level Skeleton Loader for Admin pages (/admin/*).
 */
export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Admin Dashboard"
      className="min-h-screen w-full bg-[#f8f9fb] p-6 sm:p-10"
    >
      <div className="mx-auto max-w-[1200px] space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-10 w-32 rounded-[10px]" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Skeleton className="h-28 rounded-[18px]" />
          <Skeleton className="h-28 rounded-[18px]" />
          <Skeleton className="h-28 rounded-[18px]" />
        </div>
        <Skeleton className="h-[360px] w-full rounded-[20px]" />
      </div>
    </div>
  );
}
