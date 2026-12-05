import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./legacy.css";
import { buildJsonLd, jsonLdString } from "@/lib/jsonld";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const SHARE_TITLE = "Zona Nea Latin Lounge · Beyond Nightlife. An Experience.";
const SHARE_DESCRIPTION =
  "Latin rhythms. Signature cocktails. Premium bottle service. Unforgettable nights — plus private celebrations, corporate events and venue rentals in downtown Reno.";
const SHARE_IMAGE = { url: OG_IMAGE, alt: "The marquee entrance of Zona Nea Latin Lounge in downtown Reno" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Zona Nea", "Zona Nea Latin Lounge", "La Casa del Perreo", "Latin nightclub Reno", "Latin club Reno NV",
    "reggaeton Reno", "salsa bachata Reno", "nightclub downtown Reno", "bottle service Reno", "VIP tables Reno",
    "Reno nightlife", "private events Reno", "venue rental Reno", "21+ club Reno", "discoteca latina Reno"
  ],
  category: "nightlife",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  icons: {
    icon: { url: "/assets/img/favicon.png?v=2", type: "image/png" },
    apple: "/assets/img/apple-touch-icon.png?v=2"
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["es_US"],
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE]
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE]
  },
  // paste the code from Google Search Console → Settings → Ownership verification → HTML tag
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  other: {
    "geo.region": "US-NV",
    "geo.placename": "Reno"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0B"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/assets/img/hero-base-mobile.webp?v=20261203c" media="(max-aspect-ratio: 1/1)" />
        <link rel="preload" as="image" href="/assets/img/hero-base-desktop.webp?v=20261203c" media="(min-aspect-ratio: 1/1)" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* same Google Fonts request as the original site, so typography renders identically */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;900&family=Playfair+Display:wght@600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@300;400;500;600;700;800&family=Pinyon+Script&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildJsonLd()) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
