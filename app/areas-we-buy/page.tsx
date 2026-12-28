import type { Metadata } from "next";
import { AreasWeBuyView } from "@/components/areas-we-buy-view";
import { JsonLd } from "@/components/json-ld";
import {
  areasWeBuyBreadcrumbJsonLd,
  areasWeBuyBusinessJsonLd,
  areasWeBuyCollectionJsonLd,
} from "@/lib/cities";
import { site } from "@/lib/site";

const title = "Areas We Buy in Arizona";
const description = site.areasWeBuyDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/areas-we-buy" },
  openGraph: {
    title: `${title} | Vivo Homes`,
    description,
    url: "/areas-we-buy",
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
    title: `${title} | Vivo Homes`,
    description,
    images: ["/images/az-market-aerial.jpg"],
  },
};

export default function AreasWeBuyPage() {
  return (
    <>
      <JsonLd data={areasWeBuyCollectionJsonLd()} />
      <JsonLd data={areasWeBuyBreadcrumbJsonLd()} />
      <JsonLd data={areasWeBuyBusinessJsonLd()} />
      <AreasWeBuyView />
    </>
  );
}
