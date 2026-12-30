"use client";

import type { ProfileTranslations } from "@/i18n/user/profile.translations";
import type { ProfileStatsDto, ProfileTabId } from "@/types/user/profile";

interface ProfileTabsProps {
  activeTab: ProfileTabId;
  onTabChange: (tab: ProfileTabId) => void;
  stats: ProfileStatsDto;
  labels: ProfileTranslations["tabs"];
  firstTabLabel?: string;
}

/**
 * Horizontal Profile Navigation Tabs matching Figma node 256:162-167:
 * My Projects (or Backed Projects for Supporter) | Saved / Wishlist | Transactions Log | Settings
 */
export function ProfileTabs({
  activeTab,
  onTabChange,
  stats,
  labels,
  firstTabLabel,
}: ProfileTabsProps) {
  const tabs: { id: ProfileTabId; label: string }[] = [
    {
      id: "my-projects",
      label: firstTabLabel ?? labels["my-projects"],
    },
    {
      id: "saved-wishlist",
      label: labels["saved-wishlist"],
    },
    {
      id: "transactions-log",
      label: labels["transactions-log"],
    },
    {
      id: "settings",
      label: labels.settings,
    },
  ];

  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      className="mt-8 sm:mt-10 w-full border-b border-[var(--color-border-subtle)] overflow-x-auto overflow-y-hidden no-scrollbar"
    >
      <div className="flex items-center gap-6 sm:gap-10 min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`relative pb-3 text-[15px] sm:text-[18px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "text-[var(--color-secondary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-action)] transition-all" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
