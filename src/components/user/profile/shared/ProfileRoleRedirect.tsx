"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/shared/Skeleton";
import { getStoredUserRole } from "@/lib/user-session";

interface ProfileRoleRedirectProps {
  tab?: "settings";
}

/**
 * Clean role-based dispatcher for legacy `/profile` and `/profile/edit` URLs.
 * Routes every user to their explicit role URL:
 * - Student   -> `/student/profile`
 * - Supporter -> `/supporter/profile`
 */
export function ProfileRoleRedirect({ tab }: ProfileRoleRedirectProps) {
  const router = useRouter();

  useEffect(() => {
    const role = getStoredUserRole();
    const base = role === "supporter" ? "/supporter/profile" : "/student/profile";
    router.replace(tab ? `${base}?tab=${tab}` : base);
  }, [router, tab]);

  return (
    <div className="min-h-screen w-full bg-[var(--color-primary)] overflow-x-clip">
      <div className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-6">
        <Skeleton className="h-[190px] w-full rounded-[24px]" />
        <Skeleton className="h-[112px] w-full rounded-[24px]" />
      </div>
    </div>
  );
}
