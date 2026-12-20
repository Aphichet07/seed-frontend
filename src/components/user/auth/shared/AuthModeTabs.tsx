import Link from "next/link";

interface AuthModeTabsProps {
  activeMode: "login" | "signup";
  loginLabel: string;
  signupLabel: string;
}

/**
 * Auth navigation tabs ("Log In" | "Sign Up (New Account)").
 * Matches Figma nodes 411:220 - 411:223.
 */
export function AuthModeTabs({
  activeMode,
  loginLabel,
  signupLabel,
}: AuthModeTabsProps) {
  return (
    <div className="w-full border-b border-[var(--color-border-subtle)]">
      <div className="flex items-center gap-5 sm:gap-[42px] overflow-x-auto overflow-y-hidden no-scrollbar">
        <Link
          href="/login"
          aria-current={activeMode === "login" ? "page" : undefined}
          className={`relative pb-3 sm:pb-[14px] text-[15px] sm:text-[20px] font-medium whitespace-nowrap transition-colors ${
            activeMode === "login"
              ? "text-[var(--color-action)]"
              : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
          }`}
        >
          {loginLabel}
          {activeMode === "login" && (
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-action)]" />
          )}
        </Link>

        <Link
          href="/signup"
          aria-current={activeMode === "signup" ? "page" : undefined}
          className={`relative pb-3 sm:pb-[14px] text-[15px] sm:text-[20px] font-medium whitespace-nowrap transition-colors ${
            activeMode === "signup"
              ? "text-[var(--color-action)]"
              : "text-[var(--color-text-muted)] hover:text-[var(--color-secondary)]"
          }`}
        >
          {signupLabel}
          {activeMode === "signup" && (
            <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[var(--color-action)]" />
          )}
        </Link>
      </div>
    </div>
  );
}
