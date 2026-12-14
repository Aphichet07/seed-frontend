import type { LandingTranslations } from "@/i18n/user/landing.translations";
import type { HeroPreviewCreatorDto } from "@/types/user/landing";

interface HeroPreviewCardProps {
  creator: HeroPreviewCreatorDto;
  floatingVerified: string;
  floatingMicroFundTitle: string;
  floatingMicroFundSub: string;
  showcaseTabs: LandingTranslations["showcase"]["tabs"];
}

const PREVIEW_ROWS = [
  { id: "code", iconType: "code" as const },
  { id: "brain", iconType: "brain" as const },
  { id: "gamepad", iconType: "gamepad" as const },
];

function CategoryIconBadge({
  iconType,
}: {
  iconType: "code" | "brain" | "gamepad";
}) {
  if (iconType === "code") {
    return (
      <img
        src="/assets/landing/icon-code-badge.svg"
        alt=""
        width={36}
        height={36}
        className="block w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] shrink-0"
      />
    );
  }

  if (iconType === "brain") {
    return (
      <div className="flex items-center justify-center w-[32px] h-[32px] sm:w-[35px] sm:h-[35px] rounded-[5px] bg-[#ff4e3e]/20 shrink-0">
        <img
          src="/assets/landing/icon-brain.svg"
          alt=""
          width={22}
          height={22}
          className="block w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] rounded-[5px] bg-[#10b981]/20 shrink-0">
      <img
        src="/assets/landing/icon-gamepad.svg"
        alt=""
        width={22}
        height={18}
        className="block w-[20px] h-[16.7px] sm:w-[22px] sm:h-[18.4px]"
      />
    </div>
  );
}

/**
 * Right-side hero visual card with smooth floating animations and glossy supporter badges.
 */
export function HeroPreviewCard({
  creator,
  floatingVerified,
  floatingMicroFundTitle,
  floatingMicroFundSub,
  showcaseTabs,
}: HeroPreviewCardProps) {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[590px] mx-auto lg:mx-0 py-10 sm:py-8">
      {/* Tilted pastel gradient backdrop */}
      <div
        aria-hidden="true"
        className="w-[92%] max-w-[555px] h-[520px] sm:h-[650px] rounded-[24px] -rotate-4 transition-transform duration-700 hover:-rotate-2"
        style={{
          backgroundImage:
            "linear-gradient(37.76deg, rgb(255, 255, 255) 2.09%, rgba(255, 166, 158, 0.6) 50.06%, rgba(59, 130, 246, 0.22) 74.04%, rgb(255, 255, 255) 98.02%)",
        }}
      />

      {/* Floating Top-Right Supporter Trust Pill */}
      <div className="hidden sm:flex items-center gap-2 absolute top-4 right-2 sm:right-4 z-20 glass-pill rounded-full px-4 py-2 animate-float">
        <img
          src="/assets/landing/icon-verify-filled.svg"
          alt=""
          width={16}
          height={16}
          className="block w-[16px] h-[16px]"
        />
        <span className="text-[12px] font-semibold text-[var(--color-secondary)]">
          {floatingVerified}
        </span>
      </div>

      {/* Floating Bottom-Left Micro-Funding Pill */}
      <div className="hidden sm:flex items-center gap-2.5 absolute bottom-6 left-0 sm:left-2 z-20 glass-pill rounded-2xl px-4 py-2.5 animate-float-delayed">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-action)]/12 text-[var(--color-action)] text-[13px] font-bold">
          ฿
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[var(--color-secondary)] leading-tight">
            {floatingMicroFundTitle}
          </p>
          <p className="text-[11px] text-[var(--color-text-muted)] leading-tight">
            {floatingMicroFundSub}
          </p>
        </div>
      </div>

      {/* Inner white dashboard preview card */}
      <div className="absolute inset-x-3 sm:inset-x-auto sm:w-[488px] rounded-[22px] bg-white px-5 sm:px-[42px] pt-8 sm:pt-[50px] pb-7 sm:pb-[40px] shadow-[0_18px_50px_-18px_rgba(15,23,42,0.16)] border border-black/[0.04] transition-transform duration-500 hover:-translate-y-1.5">
        {/* Creator header */}
        <div className="flex items-center gap-[12px]">
          <img
            src={creator.avatarUrl}
            alt={creator.name}
            width={44}
            height={44}
            className="w-[44px] h-[44px] rounded-full object-cover shrink-0 ring-2 ring-[var(--color-action)]/15"
          />
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-[var(--color-secondary)] leading-tight truncate">
              {creator.name}
            </p>
            <p className="mt-[4px] text-[11px] font-light text-[#1e1e1e]/50 leading-tight truncate">
              {creator.subtitle}
            </p>
          </div>
        </div>

        {/* Mini tabs */}
        <div className="mt-[18px] flex items-center gap-4 sm:gap-[20px] text-[10px] font-light text-[#1e1e1e]/50 overflow-x-auto">
          <span className="whitespace-nowrap font-medium text-black/80">
            {showcaseTabs["my-projects"]}
          </span>
          <span className="whitespace-nowrap">
            {showcaseTabs["saved-wishlist"]}
          </span>
          <span className="whitespace-nowrap">
            {showcaseTabs["transactions-log"]}
          </span>
          <span className="whitespace-nowrap">{showcaseTabs.settings}</span>
        </div>

        {/* Divider */}
        <div className="mt-[10px] mb-[14px]">
          <img
            src="/assets/landing/line-divider-sm.svg"
            alt=""
            className="w-full h-auto block"
          />
        </div>

        {/* 2-column skeleton preview cards */}
        <div className="grid grid-cols-2 sm:grid-cols-[1.53fr_1fr] gap-[10px]">
          <div className="flex flex-col gap-[10px]">
            {PREVIEW_ROWS.map((row) => (
              <div
                key={`left-${row.id}`}
                className="flex items-center gap-[10px] sm:gap-[12px] h-[64px] sm:h-[71px] rounded-[15px] border border-[var(--color-border-subtle)] bg-white px-[12px] sm:px-[14px] transition-all duration-300 hover:border-[var(--color-action)]/45 hover:translate-x-0.5"
              >
                <CategoryIconBadge iconType={row.iconType} />
                <div className="flex flex-col gap-[6px] min-w-0">
                  <div className="h-[10px] sm:h-[11px] w-[60px] sm:w-[75px] rounded-[2px] bg-black/40" />
                  <div className="h-[8px] w-[30px] sm:w-[36px] rounded-[2px] bg-[var(--color-border-subtle)]" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[10px]">
            {PREVIEW_ROWS.map((row) => (
              <div
                key={`right-${row.id}`}
                className="flex items-center gap-[10px] h-[64px] sm:h-[71px] rounded-[15px] border border-[var(--color-border-subtle)] bg-white px-[12px] overflow-hidden transition-all duration-300 hover:border-[var(--color-action)]/45 hover:translate-x-0.5"
              >
                <CategoryIconBadge iconType={row.iconType} />
                <div className="flex flex-col gap-[6px] min-w-0">
                  <div className="h-[10px] sm:h-[11px] w-[52px] sm:w-[75px] rounded-[2px] bg-black/40" />
                  <div className="h-[8px] w-[28px] sm:w-[36px] rounded-[2px] bg-[var(--color-border-subtle)]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom radar/skill chart container */}
        <div className="mt-[11px] flex items-center justify-center h-[96px] sm:h-[107px] w-full rounded-[20px] bg-[#3b82f6]/10">
          <div className="relative w-[87px] h-[80px] flex items-center justify-center animate-pulse-soft">
            <img
              src="/assets/landing/radar-outer.svg"
              alt="Creator skill chart background"
              width={87}
              height={80}
              className="block w-[87px] h-[80px]"
            />
            <img
              src="/assets/landing/radar-inner.svg"
              alt="Creator skill chart metric"
              width={61}
              height={60}
              className="absolute w-[61px] h-[60px] rotate-[18.78deg]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
