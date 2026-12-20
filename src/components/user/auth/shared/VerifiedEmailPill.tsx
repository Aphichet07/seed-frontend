interface VerifiedEmailPillProps {
  labelPrefix: string;
  email: string;
}

/**
 * Verified email pill badge shown on Profile Setup & Interests steps.
 */
export function VerifiedEmailPill({
  labelPrefix,
  email,
}: VerifiedEmailPillProps) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-white px-3 py-1 text-[11.5px] sm:text-[12px] text-[var(--color-secondary)] max-w-full">
      <img
        src="/assets/landing/icon-verify-filled.svg"
        alt=""
        width={15}
        height={15}
        className="block w-[15px] h-[15px] shrink-0"
      />
      <span className="truncate">
        {labelPrefix}: <strong className="font-medium">{email}</strong>
      </span>
    </div>
  );
}
