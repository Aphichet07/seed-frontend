import { LandingPageClient } from "@/components/user/landing/LandingPageClient";
import { landingService } from "@/services/user/landing.service";

export default async function HomePage() {
  const landingData = await landingService.getLandingPageData();

  return <LandingPageClient initialData={landingData} />;
}
