import { JsonLd } from "@/components/json-ld";
import { CityLandingView } from "@/components/city-landing-view";
import {
  cityBreadcrumbJsonLd,
  cityBusinessJsonLd,
  cityFaqJsonLd,
  cityWebPageJsonLd,
  type CityPage,
} from "@/lib/cities";

export function CityLandingPage({ city }: { city: CityPage }) {
  return (
    <>
      <JsonLd data={cityWebPageJsonLd(city)} />
      <JsonLd data={cityBusinessJsonLd(city)} />
      <JsonLd data={cityBreadcrumbJsonLd(city)} />
      <JsonLd data={cityFaqJsonLd(city)} />
      <CityLandingView city={city} />
    </>
  );
}
