import { AdminAnimateIn } from "./AdminAnimateIn";
import { AdminLocaleSwitch } from "./shell/AdminLocaleSwitch";

interface AdminPageHeaderProps {
  /** Already translated on the server. */
  title: string;
  description?: string;
  /** Slide the title block up from below when the page appears (or is refreshed). */
  animateIn?: boolean;
}

/**
 * Title block shared by every admin page (rendered on the server): title +
 * description on the left, locale switch on the right. Stacks on narrow
 * screens; the switch keeps its size.
 */
export function AdminPageHeader({ title, description, animateIn = false }: AdminPageHeaderProps) {
  const text = (
    <>
      <h1 className="text-[26px] font-medium leading-tight sm:text-[32px]">{title}</h1>
      {description && (
        <p className="mt-2 text-[14px] text-[var(--color-text-muted)]">{description}</p>
      )}
    </>
  );

  return (
    <header className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between">
      {animateIn ? (
        <AdminAnimateIn className="min-w-0">{text}</AdminAnimateIn>
      ) : (
        <div className="min-w-0">{text}</div>
      )}
      <AdminLocaleSwitch className="self-end sm:self-auto" />
    </header>
  );
}
