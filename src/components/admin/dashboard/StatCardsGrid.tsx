import Link from "next/link";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import type { AdminDashboardTranslations } from "@/i18n/admin/admin-dashboard.translations";
import type { AdminDashboardStatsDto } from "@/types/admin/dashboard";
import { AdminIcon } from "../shell/AdminIcons";
import { ADMIN_ROUTES } from "../shell/admin-nav.config";
import { currencyPrefix } from "../shared/utils/admin-format";

interface StatCard {
  key: string;
  label: string;
  value: number;
  prefix?: string;
  caption: string;
  link?: { label: string; href: string };
}

/**
 * KPI row: 1 column on mobile → 2 on sm → 4 on xl.
 * Each card stacks from the top (Figma): label → value → caption. The link
 * sits at the bottom right (`mt-auto`), so links line up across the row even
 * when one caption wraps onto two lines (grid rows stretch cards to one height).
 * Values use the action blue — the same colour as the radar chart's line.
 * Values count up with the shared AnimatedCounter (same as the landing page);
 * the cards themselves have no hover motion.
 */
export function StatCardsGrid({
  stats,
  t,
}: {
  stats: AdminDashboardStatsDto;
  t: AdminDashboardTranslations["stats"];
}) {
  const cards: StatCard[] = [
    {
      key: "pending-credibility",
      label: t.pendingCredibility.label,
      value: stats.pendingCredibilityReviews,
      caption: t.pendingCredibility.caption,
      link: { label: t.pendingCredibility.link, href: ADMIN_ROUTES.projectApprovals },
    },
    {
      key: "pending-funding",
      label: t.pendingFunding.label,
      value: stats.pendingFundingRequests,
      caption: t.pendingFunding.caption,
      link: { label: t.pendingFunding.link, href: ADMIN_ROUTES.fundingRequests },
    },
    {
      key: "active-campaigns",
      label: t.activeCampaigns.label,
      value: stats.activeCampaigns,
      caption: t.activeCampaigns.caption,
    },
    {
      key: "total-funding",
      label: t.totalFunding.label,
      // Whole baht: the counter animates integers (satang are rounded).
      value: Math.round(stats.totalRaisedMinor / 100),
      prefix: currencyPrefix(stats.currency),
      caption: t.totalFunding.caption,
    },
  ];

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <li
          key={card.key}
          className="flex flex-col rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-primary)] p-4 sm:p-5"
        >
          <p className="text-[14px] font-medium">{card.label}</p>
          <p className="mt-3 text-[28px] font-medium leading-none text-[var(--color-action)]">
            <AnimatedCounter value={card.value} prefix={card.prefix} />
          </p>
          <p className="mt-2 text-[12px] leading-snug text-[var(--color-text-muted)]">
            {card.caption}
          </p>
          {card.link && (
            <Link
              href={card.link.href}
              className="group mt-auto flex items-center gap-1 self-end pt-2 text-[12px] font-medium text-[var(--color-action)]"
            >
              {card.link.label}
              <AdminIcon
                name="arrowRight"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
