import type { Metadata } from "next";
import { ForAgentsView } from "@/components/for-agents-view";
import { JsonLd } from "@/components/json-ld";
import {
  agentFaqJsonLd,
  forAgentsBreadcrumbJsonLd,
  forAgentsWebPageJsonLd,
  site,
} from "@/lib/site";

const title = "Cash Buyer for Arizona Listing Agents";
const description = site.forAgentsDescription;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/for-agents" },
  openGraph: {
    title: `${title} | Vivo Homes`,
    description,
    url: "/for-agents",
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

export default function ForAgentsPage() {
  return (
    <>
      <JsonLd data={forAgentsWebPageJsonLd()} />
      <JsonLd data={forAgentsBreadcrumbJsonLd()} />
      <JsonLd data={agentFaqJsonLd()} />
      <ForAgentsView />
    </>
  );
}
