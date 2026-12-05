/* Structured data (schema.org JSON-LD) for Google rich results. */
import { EVENTS, type ZonaEvent } from "./events";
import { abs, ADDRESS, EMAIL, LOGO, MAP_URL, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, SOCIALS } from "./site";

const pad = (n: number) => String(n).padStart(2, "0");

/** Reno is on Pacific time: -07:00 from the 2nd Sunday of March to the 1st Sunday of November, else -08:00. */
function pacificOffset(y: number, m: number, d: number): string {
  const nthSunday = (month: number, n: number) => {
    const first = new Date(Date.UTC(y, month - 1, 1)).getUTCDay();
    return 1 + ((7 - first) % 7) + (n - 1) * 7;
  };
  const key = m * 100 + d;
  const dst = key >= 300 + nthSunday(3, 2) && key < 1100 + nthSunday(11, 1);
  return dst ? "-07:00" : "-08:00";
}

/** "4PM" → 16, "12AM" → 0 */
function hour24(t: string): number | null {
  const m = /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i.exec(t);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return h;
}

function isoAt(date: string, hour: number, addDays = 0): string {
  const [y, mo, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, mo - 1, d + addDays));
  const Y = dt.getUTCFullYear(), M = dt.getUTCMonth() + 1, D = dt.getUTCDate();
  return `${Y}-${pad(M)}-${pad(D)}T${pad(hour)}:00:00${pacificOffset(Y, M, D)}`;
}

const PLACE = {
  "@type": "Place",
  name: SITE_NAME,
  address: { "@type": "PostalAddress", ...ADDRESS }
};

function eventLd(e: ZonaEvent) {
  const [startTxt, endTxt] = (e.doors || "").split(/[–-]/);
  const sh = startTxt ? hour24(startTxt) : null;
  const eh = endTxt ? hour24(endTxt) : null;
  return {
    "@type": "Event",
    name: `${e.title} at ${SITE_NAME}`,
    description: e.desc || `${e.title} — ${e.theme ?? "Latin night"} at ${SITE_NAME}, downtown Reno. 21+.`,
    startDate: sh !== null ? isoAt(e.date, sh) : e.date,
    ...(sh !== null && eh !== null ? { endDate: isoAt(e.date, eh, eh <= sh ? 1 : 0) } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: PLACE,
    image: [abs(e.flyer || OG_IMAGE)],
    organizer: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    ...(e.djs?.length ? { performer: e.djs.map((dj) => ({ "@type": "Person", name: dj.name })) } : {}),
    typicalAgeRange: "21-"
  };
}

export function buildJsonLd(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const upcoming = EVENTS.filter((e) => e.date >= today);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["Zona Nea", "Zona Nea Reno", SITE_TAGLINE],
        inLanguage: ["en", "es"]
      },
      {
        "@type": ["NightClub", "BarOrPub"],
        "@id": `${SITE_URL}/#venue`,
        name: SITE_NAME,
        alternateName: SITE_TAGLINE,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        logo: abs(LOGO),
        image: [abs(OG_IMAGE), abs("/assets/img/full-house.jpg"), abs("/assets/img/dj-live.jpg")],
        email: EMAIL,
        address: { "@type": "PostalAddress", ...ADDRESS },
        hasMap: MAP_URL,
        areaServed: { "@type": "City", name: "Reno, Nevada" },
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Friday", "Saturday", "Sunday"], opens: "16:00", closes: "04:00" }
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "VIP bottle service", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private event & venue rental", value: true },
          { "@type": "LocationFeatureSpecification", name: "Live DJs", value: true }
        ],
        publicAccess: true,
        sameAs: SOCIALS
      },
      ...upcoming.map(eventLd)
    ]
  };
}

/** Safe to drop inside <script type="application/ld+json"> */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
