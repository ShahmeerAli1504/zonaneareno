import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Zona Nea",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B0B",
    theme_color: "#0B0B0B",
    icons: [
      { src: "/assets/img/favicon.png", type: "image/png", sizes: "any" },
      { src: "/assets/img/apple-touch-icon.png", type: "image/png", sizes: "180x180" }
    ]
  };
}
