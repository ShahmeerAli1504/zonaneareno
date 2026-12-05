"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY_REELS } from "@/lib/reels";
import { useSite } from "./SiteProvider";
import { T, Reveal } from "./T";

/** Gallery photos. Add a line here (cat = "nights" or "venue") and drop the image in public/assets/img/. */
export const PHOTOS = [
  { src: "/assets/img/full-house.jpg", alt: "A full dance floor at Zona Nea", cat: "nights" },
  { src: "/assets/img/entrance.jpg", alt: "Zona Nea marquee entrance", cat: "venue" },
  { src: "/assets/img/dj-live.jpg", alt: "DJ mixing live in the booth", cat: "nights" },
  { src: "/assets/img/crowd-hands.jpg", alt: "Guests with hands up on the dance floor", cat: "nights" },
  { src: "/assets/img/disco-ball.jpg", alt: "Disco ball over the Zona Nea dance floor", cat: "venue" },
  { src: "/assets/img/crowd-night.jpg", alt: "A packed night under the club lights", cat: "nights" },
  { src: "/assets/img/light-show.jpg", alt: "Light show over the crowd", cat: "venue" },
  { src: "/assets/img/decks.jpg", alt: "DJ decks glowing in the booth", cat: "venue" }
] as const;

type Filter = "all" | "nights" | "venue" | "motion";
type Item = { kind: "photo"; i: number; cat: string } | { kind: "reel"; i: number; cat: "motion" };

// interleave: photo, video, photo, video… then any remaining videos
const ITEMS: Item[] = [];
PHOTOS.forEach((p, i) => {
  ITEMS.push({ kind: "photo", i, cat: p.cat });
  if (GALLERY_REELS[i]) ITEMS.push({ kind: "reel", i, cat: "motion" });
});
GALLERY_REELS.slice(PHOTOS.length).forEach((_, j) => ITEMS.push({ kind: "reel", i: PHOTOS.length + j, cat: "motion" }));

const CHIPS: [Filter, string, string][] = [["all", "gal.all", "All"], ["nights", "gal.nights", "The Nights"], ["venue", "gal.venue", "The Venue"], ["motion", "gal.reels", "In Motion"]];

export function Gallery() {
  const { setModal, modal } = useSite();
  const [filter, setFilter] = useState<Filter>("all");
  const [canHover, setCanHover] = useState(false);
  const [bar, setBar] = useState({ width: 100, left: 0, atStart: true, atEnd: true });
  const track = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);
  const hover = useRef(false);
  const inView = useRef(false);
  const modalOpen = useRef(false);
  modalOpen.current = modal?.kind === "reel" || modal?.kind === "lightbox";

  useEffect(() => setCanHover(window.matchMedia("(hover: hover)").matches), []);

  const visiblePhotos = PHOTOS.map((p, i) => ({ ...p, i })).filter((p) => filter === "all" || p.cat === filter);

  const update = useCallback(() => {
    const t = track.current; if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const w = t.scrollWidth ? t.clientWidth / t.scrollWidth : 1;
    setBar({
      width: Math.min(100, w * 100),
      left: max > 0 ? (t.scrollLeft / max) * (1 - w) * 100 : 0,
      atStart: t.scrollLeft <= 4,
      atEnd: max <= 4 || t.scrollLeft + t.clientWidth >= t.scrollWidth - 4
    });
  }, []);

  const go = useCallback((d: number, user?: boolean) => {
    const t = track.current; if (!t) return;
    if (user) lastTouch.current = Date.now();
    const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    if (d > 0 && atEnd) { t.scrollTo({ left: 0 }); return; }
    const first = t.querySelector<HTMLElement>(".gal-item:not(.hide)");
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || "0") : t.clientWidth;
    t.scrollBy({ left: d * step });
  }, []);

  useEffect(() => {
    const t = track.current; if (!t) return;
    update();
    window.addEventListener("resize", update);
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => { inView.current = es[0].isIntersecting; }, { threshold: 0.4 });
      io.observe(t);
    }
    // gentle auto-advance while on screen; pauses on hover and after any interaction
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = reduce ? undefined : window.setInterval(() => {
      if (inView.current && !hover.current && !document.hidden && Date.now() - lastTouch.current > 9000 && !modalOpen.current) go(1);
    }, 4500);
    return () => { window.removeEventListener("resize", update); io?.disconnect(); if (timer) clearInterval(timer); };
  }, [go, update]);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    lastTouch.current = Date.now();
    requestAnimationFrame(() => { track.current?.scrollTo({ left: 0, behavior: "auto" }); update(); });
  };

  const touched = () => { lastTouch.current = Date.now(); };

  return (
    <section className="section gallery-sec" id="gallery">
      <div className="wrap">
        <Reveal className="sec-head">
          <T as="p" className="kicker" k="gal.kicker">Gallery</T>
          <T as="h2" className="h2" k="gal.title">Moments <span className="foil">After Dark.</span></T>
          <T as="p" className="sec-sub" k="gal.sub">Explore the atmosphere, energy and experiences that define Zona Nea.</T>
        </Reveal>
        <div className="chips" id="galFilters" role="tablist" aria-label="Gallery filter">
          {CHIPS.map(([f, k, label]) => (
            <T key={f} as="button" className={"chip" + (filter === f ? " on" : "")} data-f={f} k={k} onClick={() => pickFilter(f)}>{label}</T>
          ))}
        </div>
        <Reveal className="gal-slider">
          <button className="gal-arrow prev" id="galPrev" type="button" aria-label="Previous" disabled={bar.atStart} onClick={() => go(-1, true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div
            className="gal-track" id="gallery-grid" ref={track}
            onScroll={update} onPointerDown={touched} onWheel={touched} onTouchStart={touched}
            onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; }}
          >
            {ITEMS.map((it) => {
              const hide = filter !== "all" && it.cat !== filter;
              if (it.kind === "photo") {
                const p = PHOTOS[it.i];
                return (
                  <figure key={"p" + it.i} className={"gal-item" + (hide ? " hide" : "")} data-cat={p.cat}
                    onClick={() => setModal({ kind: "lightbox", srcs: visiblePhotos, index: Math.max(0, visiblePhotos.findIndex((v) => v.i === it.i)) })}>
                    <img src={p.src} alt={p.alt} loading="lazy" />
                  </figure>
                );
              }
              return <ReelCard key={"r" + it.i} index={it.i} hide={hide} canHover={canHover} onOpen={() => setModal({ kind: "reel", index: it.i })} />;
            })}
          </div>
          <button className="gal-arrow next" id="galNext" type="button" aria-label="Next" disabled={bar.atEnd} onClick={() => go(1, true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </Reveal>
        <div className="gal-foot">
          <div className="gal-bar" aria-hidden="true"><span id="galProgress" style={{ width: bar.width + "%", left: bar.left + "%" }} /></div>
          <T className="gal-hint" k="gal.reelsSub">Tap any video to watch with sound.</T>
        </div>
        <Reveal className="center">
          <a className="btn btn-ghost" href="https://www.instagram.com/zonaneareno/" target="_blank" rel="noopener">Instagram · @zonaneareno</a>
          <a className="btn btn-ghost" href="https://www.tiktok.com/@zonanea.reno" target="_blank" rel="noopener">TikTok · @zonanea.reno</a>
        </Reveal>
      </div>
    </section>
  );
}

function ReelCard({ index, hide, canHover, onOpen }: { index: number; hide: boolean; canHover: boolean; onOpen: () => void }) {
  const r = GALLERY_REELS[index];
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const enter = () => {
    const v = video.current; if (!v) return;
    if (!v.src) v.src = r.src;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const leave = () => { video.current?.pause(); setPlaying(false); };
  return (
    <button
      className={"gal-item reel" + (hide ? " hide" : "") + (playing ? " playing" : "")} type="button" data-cat="motion"
      aria-label={`Play video: ${r.title}`} onClick={onOpen}
      onMouseEnter={canHover ? enter : undefined} onMouseLeave={canHover ? leave : undefined}
    >
      <img src={r.poster} alt="" loading="lazy" />
      {canHover && <video ref={video} muted loop playsInline preload="none" />}
      <span className="reel-play" aria-hidden="true" />
      <div className="reel-info">{r.tag && <small>{r.tag}</small>}<h3>{r.title}</h3><p>{r.caption || ""}</p></div>
    </button>
  );
}
