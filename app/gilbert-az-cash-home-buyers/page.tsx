import { CityLandingPage } from "@/components/city-landing-page";
import { cityPageBySlug, cityPageMetadata } from "@/lib/cities";

const city = cityPageBySlug.gilbert;

export const metadata = cityPageMetadata(city);

export default function GilbertCashHomeBuyersPage() {
  return <CityLandingPage city={city} />;
}
