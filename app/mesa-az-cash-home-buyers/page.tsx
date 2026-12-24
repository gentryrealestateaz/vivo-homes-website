import { CityLandingPage } from "@/components/city-landing-page";
import { cityPageBySlug, cityPageMetadata } from "@/lib/cities";

const city = cityPageBySlug.mesa;

export const metadata = cityPageMetadata(city);

export default function MesaCashHomeBuyersPage() {
  return <CityLandingPage city={city} />;
}
