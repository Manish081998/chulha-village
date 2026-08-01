import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { SignatureStamp } from "@/components/signature-stamp";
import KineticGrid from "@/components/ui/kinetic-grid";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Village-Themed Family Restaurant in Thane`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Chulha Village",
    "village themed restaurant Thane",
    "family restaurant Thane",
    "multi-cuisine restaurant Thane",
    "birthday party restaurant Thane",
    "outdoor dining Thane",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Village-Themed Family Restaurant in Thane`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lantern-lit courtyard seating at Chulha Village at dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Village-Themed Family Restaurant in Thane`,
    description: siteConfig.description,
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: siteConfig.url,
  },
  authors: [{ name: "Manish Gupta", url: "https://github.com/ManishVlogs" }],
  creator: "Manish Gupta",
};

const CREATOR_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Manish Gupta",
  sameAs: [
    "https://github.com/ManishVlogs",
    "https://www.linkedin.com/in/manish-gupta-2579071b8",
    "https://instagram.com/dgodofmind",
  ],
};

function RestaurantJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/og-image.jpg`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    priceRange: siteConfig.priceRange,
    servesCuisine: siteConfig.cuisines,
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
      },
    ],
    sameAs: [siteConfig.instagramUrl, siteConfig.facebookUrl].filter(
      (url) => url && !url.startsWith("["),
    ),
  };

  return (
    <Script
      id="restaurant-jsonld"
      type="application/ld+json"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground pb-16 md:pb-0">
        <RestaurantJsonLd />
        <Script
          id="creator-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(CREATOR_JSON_LD) }}
        />
        <KineticGrid
          globalColor="warm"
          className="fixed inset-0 -z-10 min-h-0 pointer-events-none"
        />
        <div className="grain-overlay" aria-hidden="true" />
        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileActionBar />
        <SignatureStamp />
      </body>
    </html>
  );
}
