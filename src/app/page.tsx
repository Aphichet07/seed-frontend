import { LandingPageClient } from "@/components/landing/LandingPageClient";
import { landingService } from "@/services/landing.service";

export default async function HomePage() {
  const landingData = await landingService.getLandingPageData();

  return <LandingPageClient initialData={landingData} />;
}
