interface DashboardCardProps {
  title: string;
  subtitle?: string;
  /** Right side of the header row (e.g. "View All"). */
  action?: React.ReactNode;
  className?: string;
  /** Extra classes for the body (e.g. to host a scroll area). */
  bodyClassName?: string;
  children: React.ReactNode;
}

/**
 * Shared card frame for dashboard panels: header (title / subtitle / action) + body.
 */
export function DashboardCard({
  title,
  subtitle,
  action,
  className = "",
  bodyClassName = "",
  children,
}: DashboardCardProps) {
  return (
    <section
      className={`flex min-w-0 flex-col rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] p-4 sm:p-5 ${className}`}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[16px] font-medium">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
              {subtitle}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className={`mt-4 flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
