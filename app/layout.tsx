import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { siteIndexable } from "@/lib/seo";
import { businessJsonLd, site } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vivo Homes | Cash Buyer for Arizona Real Estate Agents",
    template: "%s | Vivo Homes",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.licensee }],
  creator: site.name,
  publisher: site.broker,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Vivo Homes | Cash Buyer for Arizona Real Estate Agents",
    description: site.description,
    images: [
      {
        url: "/images/arizona-sunset-hero.jpg",
        width: 1920,
        height: 1255,
        alt: "Saguaro cacti at sunset in the Arizona desert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivo Homes | Cash Buyer for Arizona Real Estate Agents",
    description: site.description,
    images: ["/images/arizona-sunset-hero.jpg"],
  },
  robots: siteIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <JsonLd data={businessJsonLd()} />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
