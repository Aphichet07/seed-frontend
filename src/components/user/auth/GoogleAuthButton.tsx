"use client";

interface GoogleAuthButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

/**
 * Google OAuth button for university (.ac.th / .edu) or general accounts.
 * Matches Figma node 411:201.
 */
export function GoogleAuthButton({
  label,
  onClick,
  disabled = false,
}: GoogleAuthButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex items-center justify-center gap-3 w-full h-[49px] px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[14px] sm:text-[16px] font-normal text-[var(--color-secondary)] hover:bg-neutral-50 hover:border-black/30 active:scale-[0.995] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <img
        src="/assets/auth/icon-google.svg"
        alt=""
        width={22}
        height={22}
        className="block w-[22px] h-[22px] shrink-0"
      />
      <span className="truncate">{label}</span>
    </button>
  );
}
