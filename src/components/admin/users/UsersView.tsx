import { ADMIN_USERS_TRANSLATIONS } from "@/i18n/admin/admin-users.translations";
import type { AdminUsersDto } from "@/types/admin/users";
import type { SupportedLocale } from "@/types/shared";
import { ADMIN_FILTER_ALL } from "../AdminFilterChips";
import { AdminMasterDetail } from "../AdminMasterDetail";
import { AdminPageHeader } from "../AdminPageHeader";
import { UserAccountProvider } from "./UserAccountState";
import { UserDetail } from "./UserDetail";
import { UserListRow } from "./UserList";

/**
 * `/admin/users` page body — same frame as Funding Requests (AdminMasterDetail):
 *
 *   ┌ Header ─────────────────────────────────────────── [EN] ┐
 *   ├ [All Users] [Student Creator] [Supporter]                ┤
 *   ├ User list (300–360px) │ Profile pane (scrolls) + action  ┤  lg+
 *   └───────────────────────────────────────────────────────────┘
 *
 * Rendered on the server in the admin's language: header, rows and profile
 * panes arrive as finished output. Below lg the list shows first; choosing a
 * user swaps it for the pane. Suspend / reactivate are kept in memory only
 * (mock, UserAccountProvider).
 */
export function UsersView({ data, locale }: { data: AdminUsersDto; locale: SupportedLocale }) {
  const t = ADMIN_USERS_TRANSLATIONS[locale];

  return (
    <UserAccountProvider
      t={{
        body: t.suspendDialog.body,
        close: t.suspendDialog.close,
        cancel: t.suspendDialog.cancel,
        confirm: t.suspendDialog.confirm,
      }}
    >
      <AdminMasterDetail
        header={<AdminPageHeader title={t.title} description={t.description} />}
        filterLabel={t.filters.label}
        filterOptions={[
          { key: ADMIN_FILTER_ALL, label: t.filters.all },
          { key: "student", label: t.roles.student },
          { key: "general", label: t.roles.general },
        ]}
        sectionLabel={t.listLabel}
        listLabel={t.listLabel}
        emptyText={t.empty}
        emptyFilterText={t.empty}
        selectPrompt={t.selectPrompt}
        items={data.users.map((user) => ({
          id: user.userPublicId,
          group: user.role,
          row: <UserListRow user={user} generatedAt={data.generatedAt} t={t} locale={locale} />,
          detail: (
            <UserDetail
              user={user}
              categories={data.categories}
              generatedAt={data.generatedAt}
              t={t}
              locale={locale}
            />
          ),
        }))}
      />
    </UserAccountProvider>
  );
}
