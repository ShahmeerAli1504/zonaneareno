"use client";

import { Children, isValidElement, useEffect, useState, type ReactElement, type ReactNode } from "react";
import { fmtLong, parseKey, upcoming, type Night } from "@/lib/schedule";
import { useSite } from "./SiteProvider";
import { T } from "./T";

/** true after hydration — date-based content renders on the client only (visitor's local "today") */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function Year() {
  const m = useMounted();
  return <span id="yr">{m ? new Date().getFullYear() : ""}</span>;
}

export function NextUp() {
  const { lang, ui } = useSite();
  const m = useMounted();
  const next = m ? upcoming(1)[0] : undefined;
  return (
    <div className="next-up" id="nextUp" hidden={!next}>
      <p className="next-label"><T k="hero.next">The Next Experience</T></p>
      <strong id="nextTitle">{next?.title}</strong>
      <span id="nextDate">{next ? `${fmtLong(parseKey(next.date), lang, ui)}${next.doors ? " · " + next.doors : ""}` : ""}</span>
    </div>
  );
}

export function MenuOpenButton({ index, className, aria, k, children }: { index: number; className: string; aria?: string; k: string; children: ReactNode }) {
  const { setModal } = useSite();
  return (
    <T as="button" type="button" className={className} aria-label={aria} k={k} onClick={() => setModal({ kind: "menu", index })}>
      {children}
    </T>
  );
}

/** Event category cards: tapping one highlights it (phones have no hover). */
export function CatGroup({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="categories">
      {Children.toArray(children).filter(isValidElement).map((child, i) => (
        <T as="article" reveal key={i} className={"cat" + (active === i ? " is-active" : "")} onClick={() => setActive(i)}>
          {(child as ReactElement<{ children: ReactNode }>).props.children}
        </T>
      ))}
    </div>
  );
}

/** Floating "Request an Event" button — shown after the hero, hidden while the inquiry section is on screen. */
export function FloatCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let inView = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.8 && !inView);
    const sec = document.getElementById("request");
    let io: IntersectionObserver | undefined;
    if (sec && "IntersectionObserver" in window) {
      io = new IntersectionObserver((e) => { inView = e[0].isIntersecting; update(); }, { threshold: 0.05 });
      io.observe(sec);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io?.disconnect(); };
  }, []);
  return (
    <a href="#request" className={"float-cta" + (show ? " show" : "")} id="floatCta" aria-label="Request an Event">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z" /></svg>
      <T k="cta.request">Request an Event</T>
    </a>
  );
}

/* ================= UPCOMING EVENTS ================= */
export function Events() {
  const { lang, ui, setModal } = useSite();
  const m = useMounted();
  const nights: Night[] = m ? upcoming(4) : [];
  return (
    <section className="section calendar-sec" id="events">
      <div className="wrap">
        <T reveal className="sec-head" as="div">
          <T as="p" className="kicker" k="ev.kicker">Upcoming Events</T>
          <T as="h2" className="h2" k="ev.title">Your Next <span className="foil">Unforgettable Night.</span></T>
          <T as="p" className="sec-sub" k="ev.sub">Explore our upcoming events, featured DJs and exclusive nightlife experiences.</T>
        </T>

        <T reveal as="div" className="weekend" id="weekend" hidden={m && !nights.length}>
          {nights.length > 0 && (
            <>
              <div className="wk-label"><h3>{ui.nextNights} <span className="foil">Zona Nea</span></h3><span>{ui.tapNight}</span></div>
              {nights.map((e, i) => {
                const d = parseKey(e.date);
                return (
                  <button key={e.date + i} className={"wk" + (e.special ? " special" : "")} onClick={() => setModal({ kind: "event", event: e })}>
                    {e.special && <span className="wk-badge">{ui.special}</span>}
                    <span className="wk-day">{ui.dowLong[d.getDay()]}</span>
                    <div className="wk-date">{ui.months[d.getMonth()].slice(0, 3)} {d.getDate()}</div>
                    <h4>{e.title}</h4>
                    <p>{e.doors || ""}</p>
                    {e.theme && <span className="wk-theme">{e.theme}</span>}
                  </button>
                );
              })}
            </>
          )}
        </T>

        <T as="p" className="cal-note" k="ev.note">Lineups are subject to change — follow <a href="https://www.instagram.com/zonaneareno/" target="_blank" rel="noopener">@zonaneareno</a> for the latest announcements. VIP tables are first come, first served.</T>
      </div>
    </section>
  );
}
