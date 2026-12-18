import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SellView } from "@/components/sell-view";
import { cleanReference, faqJsonLd, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell a House in Gilbert, Phoenix & Arizona",
  description: site.sellDescription,
  alternates: { canonical: "/sell-my-house-fast-arizona" },
  openGraph: {
    title: "Sell a House in Gilbert, Phoenix & Arizona",
    description: site.sellDescription,
    url: "/sell-my-house-fast-arizona",
    images: [
      {
        url: "/images/az-market-aerial.jpg",
        width: 1920,
        height: 1279,
        alt: "Aerial view of an Arizona residential community with lakes and desert mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell a House in Gilbert, Phoenix & Arizona",
    description: site.sellDescription,
    images: ["/images/az-market-aerial.jpg"],
  },
};

export default async function SellPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string; ref?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <SellView submitted={params.submitted} reference={cleanReference(params.ref)} />
    </>
  );
}
