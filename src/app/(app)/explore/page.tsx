import type { Metadata } from "next";
import { ExplorePageClient } from "@/components/explore/ExplorePageClient";
import { exploreService } from "@/services/explore.service";

export const metadata: Metadata = {
  title: "Explore — SEEDS",
  description:
    "Discover and back verified student innovations from Thai universities.",
};

export default async function ExplorePage() {
  const exploreData = await exploreService.getExplorePageData();

  return <ExplorePageClient initialData={exploreData} />;
}
