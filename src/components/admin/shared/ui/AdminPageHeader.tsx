import { AdminLocaleSwitch } from "../../shell/AdminLocaleSwitch";

/**
 * Title block shared by every admin page (rendered on the server): the page
 * title on the left, locale switch on the right, vertically centred. Stacks on
 * narrow screens; the switch keeps its size. No description line and no
 * entrance animation.
 */
export function AdminPageHeader({ title }: { /** Already translated on the server. */ title: string }) {
  return (
    <header className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="min-w-0 text-[26px] font-medium leading-tight sm:text-[32px]">{title}</h1>
      <AdminLocaleSwitch className="self-end sm:self-auto" />
    </header>
  );
}
