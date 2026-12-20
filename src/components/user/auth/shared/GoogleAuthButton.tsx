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
      className="flex items-center justify-center gap-2.5 sm:gap-3 w-full min-h-[48px] py-2.5 px-3.5 sm:px-4 rounded-[10px] border border-[var(--color-border-subtle)] bg-white text-[13px] sm:text-[15px] font-normal text-[var(--color-secondary)] hover:bg-neutral-50 hover:border-black/30 active:scale-[0.995] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <img
        src="/assets/auth/icon-google.svg"
        alt=""
        width={20}
        height={20}
        className="block w-[20px] h-[20px] shrink-0"
      />
      <span className="leading-snug text-center">{label}</span>
    </button>
  );
}
