import type {
  AdminCategoryDto,
  AdminProjectApprovalRequestDto,
} from "@/types/admin/project-approvals";
import type { SupportedLocale } from "@/types/shared";
import { getAdminCategoryColor, getAdminCategoryName } from "../admin-category";
import { formatRelativeTime } from "../dashboard/dashboard-format";

/**
 * One row of a request queue (rendered on the server) — shared by Project
 * Approvals and Funding Requests; AdminMasterDetail wraps it in the
 * selectable row (hover tint, blue left bar, selected state).
 * Layout: [category ········ time] / title / creator · university.
 */
export function ApprovalRequestRow({
  request,
  categories,
  generatedAt,
  locale,
}: {
  request: AdminProjectApprovalRequestDto;
  categories: AdminCategoryDto[];
  generatedAt: string;
  locale: SupportedLocale;
}) {
  const category = categories.find((c) => c.slug === request.categorySlug);

  return (
    <>
      <div className="flex items-baseline justify-between gap-3 text-[11px]">
        <span
          className="min-w-0 truncate"
          style={{ color: getAdminCategoryColor(request.categorySlug) }}
        >
          {category ? getAdminCategoryName(category, locale) : request.categorySlug}
        </span>
        <time
          dateTime={request.submittedAt}
          className="shrink-0 tabular-nums text-[var(--color-text-muted)]"
        >
          {formatRelativeTime(request.submittedAt, generatedAt, locale)}
        </time>
      </div>
      <p className="mt-1 text-[13px] font-medium leading-snug">{request.title}</p>
      <p
        className="mt-0.5 truncate text-[11px] text-[var(--color-text-muted)]"
        title={locale === "TH" ? request.universityNameTh : request.universityNameEn}
      >
        {request.creatorDisplayName} · {request.universitySlug.toUpperCase()}
      </p>
    </>
  );
}
