interface SkeletonProps {
  className?: string;
}

/**
 * Shared Skeleton loading primitive with smooth shimmer wave.
 * Reusable across both User FE and Admin FE.
 */
export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-[10px] ${className}`}
    />
  );
}
