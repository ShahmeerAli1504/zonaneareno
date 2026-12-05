/* Shared SEO facts — used by layout metadata, sitemap, robots, manifest and JSON-LD. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://zonaneareno.com").replace(/\/+$/, "");

export const SITE_NAME = "Zona Nea Latin Lounge";
export const SITE_TAGLINE = "La Casa del Perreo";
export const SITE_TITLE = "Zona Nea Latin Lounge · Latin Nightclub & Bar in Downtown Reno, NV";
export const SITE_DESCRIPTION =
  "Zona Nea Latin Lounge — La Casa del Perreo. Downtown Reno's premium 21+ Latin nightclub: reggaetón, salsa, bachata, signature cocktails, VIP bottle service, private celebrations, corporate events and venue rentals. 434 N Virginia St, Reno NV. Open Thursday – Sunday.";

export const ADDRESS = {
  streetAddress: "434 N Virginia St",
  addressLocality: "Reno",
  addressRegion: "NV",
  postalCode: "89501",
  addressCountry: "US"
};

export const EMAIL = "zona.nea.nvops@gmail.com";
export const SOCIALS = ["https://www.instagram.com/zonaneareno/", "https://www.tiktok.com/@zonanea.reno"];
export const MAP_URL = "https://www.google.com/maps?q=434+N+Virginia+St,+Reno,+NV+89501";
export const OG_IMAGE = "/assets/img/entrance.jpg";
export const LOGO = "/assets/img/logo.png";

export const abs = (path: string) => (path.startsWith("http") ? path : SITE_URL + (path.startsWith("/") ? path : "/" + path));
