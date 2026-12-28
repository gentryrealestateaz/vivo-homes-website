import { CityLandingPage } from "@/components/city-landing-page";
import { cityPageBySlug, cityPageMetadata } from "@/lib/cities";

const city = cityPageBySlug.scottsdale;

export const metadata = cityPageMetadata(city);

export default function ScottsdaleCashHomeBuyersPage() {
  return <CityLandingPage city={city} />;
}
