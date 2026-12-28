import { CityLandingPage } from "@/components/city-landing-page";
import { cityPageBySlug, cityPageMetadata } from "@/lib/cities";

const city = cityPageBySlug.chandler;

export const metadata = cityPageMetadata(city);

export default function ChandlerCashHomeBuyersPage() {
  return <CityLandingPage city={city} />;
}
