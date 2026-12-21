import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { siteIndexable } from "@/lib/seo";
import { businessJsonLd, site } from "@/lib/site";
import "./globals.css";

// Vendored Google Fonts files. next/font/google on Next.js 15.5 reads the font
// URL extension with a non-null assertion, so a 200 response that uses an
// extensionless /l/font URL fails the production build.
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: "Arial",
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin.woff2",
      weight: "300 500",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-latin-italic.woff2",
      weight: "300 500",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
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
  verification: {
    other: {
      "msvalidate.01": "34EA90582F60D7DD35CA79B18A9FED63",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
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
