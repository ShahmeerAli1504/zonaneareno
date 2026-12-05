import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./legacy.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://zonaneareno.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Zona Nea Latin Lounge · La Casa del Perreo · Reno, NV",
  description:
    "Zona Nea Latin Lounge — La Casa del Perreo. Downtown Reno's premium 21+ Latin lounge: Latin rhythms, signature cocktails, premium bottle service, private celebrations, corporate events and venue rentals. 434 N Virginia St, Reno NV.",
  icons: {
    icon: { url: "/assets/img/favicon.png?v=2", type: "image/png" },
    apple: "/assets/img/apple-touch-icon.png?v=2"
  },
  openGraph: {
    type: "website",
    title: "Zona Nea Latin Lounge · Beyond Nightlife. An Experience.",
    description:
      "Latin rhythms. Signature cocktails. Premium bottle service. Unforgettable nights — plus private celebrations, corporate events and venue rentals in downtown Reno.",
    images: ["/assets/img/entrance.jpg"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0B"
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "NightClub",
  name: "Zona Nea Latin Lounge",
  alternateName: "La Casa del Perreo",
  address: { "@type": "PostalAddress", streetAddress: "434 N Virginia St", addressLocality: "Reno", addressRegion: "NV", postalCode: "89501", addressCountry: "US" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Friday", "Saturday", "Sunday"] }],
  email: "zona.nea.nvops@gmail.com",
  sameAs: ["https://www.instagram.com/zonaneareno/", "https://www.tiktok.com/@zonanea.reno"]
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
