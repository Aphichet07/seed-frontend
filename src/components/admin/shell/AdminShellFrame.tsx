"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { writeAdminSidebarCookie } from "@/services/admin/admin-sidebar";

interface AdminSidebarState {
  collapsed: boolean;
  toggle: () => void;
}

const AdminSidebarContext = createContext<AdminSidebarState | null>(null);

export function useAdminSidebar(): AdminSidebarState {
  const value = useContext(AdminSidebarContext);
  if (!value) throw new Error("useAdminSidebar must be used inside <AdminShellFrame>");
  return value;
}

/**
 * Outer div of the admin shell. Holds the desktop sidebar's open / closed
 * state and exposes it as `data-sidebar="expanded|collapsed"` on a `group/shell`
 * wrapper, so the server-rendered sidebar and content can restyle themselves
 * with `lg:group-data-[sidebar=collapsed]/shell:*` classes — no client code
 * needed inside them. The choice is saved in a cookie for the next visit.
 */
export function AdminShellFrame({
  initialCollapsed,
  children,
}: {
  initialCollapsed: boolean;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  const toggle = useCallback(() => {
    setCollapsed((current) => {
      writeAdminSidebarCookie(!current);
      return !current;
    });
  }, []);

  const value = useMemo(() => ({ collapsed, toggle }), [collapsed, toggle]);

  return (
    <AdminSidebarContext.Provider value={value}>
      <div
        data-sidebar={collapsed ? "collapsed" : "expanded"}
        className="group/shell min-h-screen bg-[var(--color-primary)] text-[var(--color-secondary)]"
      >
        {children}
      </div>
    </AdminSidebarContext.Provider>
  );
}
