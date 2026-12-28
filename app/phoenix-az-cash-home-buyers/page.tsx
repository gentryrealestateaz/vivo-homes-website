import { CityLandingPage } from "@/components/city-landing-page";
import { cityPageBySlug, cityPageMetadata } from "@/lib/cities";

const city = cityPageBySlug.phoenix;

export const metadata = cityPageMetadata(city);

export default function PhoenixCashHomeBuyersPage() {
  return <CityLandingPage city={city} />;
}
