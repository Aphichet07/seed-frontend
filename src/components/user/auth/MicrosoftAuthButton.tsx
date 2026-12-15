"use client";

interface MicrosoftAuthButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

/**
 * Microsoft 365 / University SSO login button (Students only).
 * Reusable across Login and Sign Up flows.
 */
export function MicrosoftAuthButton({
  label,
  onClick,
  disabled = false,
}: MicrosoftAuthButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-3 w-full h-[49px] px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] sm:text-[16px] font-normal text-[var(--color-secondary)] hover:bg-neutral-50 hover:border-black/30 active:scale-[0.995] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {/* Official 4-tile Microsoft logo */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 21 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="9" height="9" fill="#F25022" />
        <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
        <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
        <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
      </svg>
      <span className="truncate">{label}</span>
    </button>
  );
}
