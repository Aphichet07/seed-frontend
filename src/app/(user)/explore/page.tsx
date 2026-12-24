import type { Metadata } from "next";
import { ExplorePageClient } from "@/components/user/explore/ExplorePageClient";

export const metadata: Metadata = {
  title: "Explore Student Projects | SEEDS",
  description:
    "Discover verified KMUTT student projects across Science & Tech, Art & Design, Film & Animation, and Game Development.",
};

/**
 * Public Explore page (`/explore`).
 * Accessible without logging in: visitors can browse 20 curated projects and
 * inspect any project detail page, while search/filter/interaction actions
 * prompt guests to log in or sign up.
 */
export default function ExplorePage() {
  return <ExplorePageClient />;
}
