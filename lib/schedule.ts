import { EVENTS, WEEKLY, type ZonaEvent } from "./events";
import type { Lang, UIStrings } from "./i18n";

export type Night = ZonaEvent & { special?: boolean; weekly?: boolean };

const pad = (n: number) => String(n).padStart(2, "0");
export const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };

export const startOfToday = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };

export const fmtLong = (d: Date, lang: Lang, ui: UIStrings) => lang === "es"
  ? `${ui.dowLong[d.getDay()]} ${d.getDate()} de ${ui.months[d.getMonth()].toLowerCase()}`
  : `${ui.dowLong[d.getDay()]}, ${ui.months[d.getMonth()].slice(0, 3)} ${d.getDate()}`;

const specialsByDate: Record<string, Night[]> = {};
EVENTS.forEach((e) => { if (e?.date) (specialsByDate[e.date] ||= []).push({ special: true, ...e }); });

export function eventsOn(d: Date, today: Date): Night[] {
  const k = keyOf(d);
  if (specialsByDate[k]) return specialsByDate[k];
  if (d >= today) {
    const w = WEEKLY.find((x) => x.day === d.getDay());
    if (w) { const { day: _day, ...rest } = w; return [{ date: k, weekly: true, ...rest }]; }
  }
  return [];
}

/** The next `n` nights from today: special events first, weekly nights filling the gaps. */
export function upcoming(n: number, today = startOfToday()): Night[] {
  const out: Night[] = [];
  const d = new Date(today);
  for (let i = 0; i < 400 && out.length < n; i++) {
    out.push(...eventsOn(d, today));
    d.setDate(d.getDate() + 1);
  }
  return out.slice(0, n);
}
