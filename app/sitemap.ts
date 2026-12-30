import type { MetadataRoute } from "next";
import { EVENTS } from "@/lib/events";
import { abs, OG_IMAGE, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // one-page site: the home page, with its key images so Google Images can index them
  const flyers = EVENTS.flatMap((e) => [e.flyer, ...(e.moreFlyers || [])]).filter((f): f is string => !!f);
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [OG_IMAGE, "/assets/img/dj-live.jpg", "/assets/img/full-house.jpg", ...flyers].map(abs)
    }
  ];
}
