"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { ES } from "@/lib/i18n";
import { GALLERY_REELS } from "@/lib/reels";
import { fmtLong, keyOf, parseKey, startOfToday } from "@/lib/schedule";
import { useMounted } from "./ClientBits";
import { useSite, type ModalState } from "./SiteProvider";
import { T } from "./T";

type Kind = NonNullable<ModalState>["kind"];

/** Shared pop-up shell: backdrop / [data-close] click closes, Escape closes, arrows step. */
function Modal({ kind, id, label, labelledBy, onStep, children }: {
  kind: Kind; id: string; label?: string; labelledBy?: string; onStep?: (d: number) => void; children: ReactNode;
}) {
  const { modal, closeModal } = useSite();
  const open = modal?.kind === kind;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    ref.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (onStep && e.key === "ArrowRight") onStep(1);
      if (onStep && e.key === "ArrowLeft") onStep(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeModal, onStep]);

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t === e.currentTarget || t.closest("[data-close]")) closeModal();
  };

  return (
    <div className="modal" id={id} role="dialog" aria-modal="true" aria-label={label} aria-labelledby={labelledBy} hidden={!open} onClick={onClick} ref={ref}>
      {children}
    </div>
  );
}

const X = () => <button className="modal-x" data-close aria-label="Close">&times;</button>;

/* ---------------- event details ---------------- */
/** The night's poster; nights with several posters get a row of thumbnails to switch between them. */
function Posters({ srcs, title }: { srcs: string[]; title: string }) {
  const [i, setI] = useState(0);
  if (srcs.length === 1) return <img className="ev-flyer" src={srcs[0]} alt={`${title} flyer`} />;
  return (
    <div className="ev-posters">
      <img className="ev-flyer" src={srcs[i]} alt={`${title} flyer ${i + 1} of ${srcs.length}`} />
      <div className="ev-thumbs">
        {srcs.map((s, n) => (
          <button key={s} type="button" aria-label={`Flyer ${n + 1}`} aria-pressed={n === i} onClick={() => setI(n)}><img src={s} alt="" /></button>
        ))}
      </div>
    </div>
  );
}

function EventModal() {
  const { modal, lang, ui } = useSite();
  const e = modal?.kind === "event" ? modal.event : null;
  let body: ReactNode = null;
  if (e) {
    const d = parseKey(e.date);
    const past = d < startOfToday();
    const djs = (e.djs || []).map((x, i) => (
      <span key={i}>{i > 0 && " · "}{x.ig ? <a href={`https://www.instagram.com/${x.ig}/`} target="_blank" rel="noopener">{x.name}</a> : x.name}</span>
    ));
    const rows: [string, ReactNode][] = ([
      [ui.theme, e.theme],
      [ui.music, djs.length ? djs : e.weekly ? ui.residents : ""],
      [ui.sound, e.sound],
      [ui.doors, e.doors],
      [ui.specialRow, e.promo],
      [ui.dress, e.dress],
      [ui.entry, ui.entryVal],
      [ui.vip, past ? "" : ui.vipVal]
    ] as [string, ReactNode][]).filter((r) => r[1]);
    body = (
      <>
        {e.flyer && <Posters key={e.date + e.title} srcs={[e.flyer, ...(e.moreFlyers || [])]} title={e.title} />}
        <div className="ev-body">
          <p className="kicker">{past ? ui.pastNight : e.special ? ui.specialEvent : ui.weeklyNight}</p>
          <h3 id="evTitle">{e.title}</h3>
          <p className="ev-when">{fmtLong(d, lang, ui)}, {d.getFullYear()}</p>
          {e.desc && <p>{e.desc}</p>}
          <dl className="ev-rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="ev-actions">
            {past
              ? <a className="btn btn-ghost" href="#gallery" data-close>{ui.recap}</a>
              : <>
                  <a className="btn btn-gold" href="https://www.instagram.com/zonaneareno/" target="_blank" rel="noopener">{ui.follow}</a>
                  <T as="a" className="btn btn-ghost" href="#request" k="cta.request">Request an Event</T>
                </>}
          </div>
        </div>
      </>
    );
  }
  return (
    <Modal kind="event" id="eventModal" labelledBy="evTitle">
      <div className="modal-card ev-card"><X /><div id="evBody">{body}</div></div>
    </Modal>
  );
}

/* ---------------- video player ---------------- */
function ReelModal() {
  const { modal, setModal } = useSite();
  const open = modal?.kind === "reel";
  const idx = open ? modal.index : 0;
  const r = GALLERY_REELS[idx];
  const video = useRef<HTMLVideoElement>(null);
  const step = (d: number) => setModal({ kind: "reel", index: (idx + d + GALLERY_REELS.length) % GALLERY_REELS.length });

  useEffect(() => {
    const v = video.current; if (!v) return;
    if (open) { v.muted = false; v.play().catch(() => {}); } else v.pause();
  }, [open, idx]);

  return (
    <Modal kind="reel" id="reelModal" label="Video player" onStep={open ? step : undefined}>
      <X />
      <button className="reel-nav prev" id="reelPrev" aria-label="Previous video" onClick={() => step(-1)}>‹</button>
      <div className={"reel-player" + (r?.wide ? " wide" : "")}>
        <video id="reelVideo" ref={video} playsInline controls src={open ? r.src : undefined} poster={open ? r.poster : undefined} onEnded={() => step(1)} />
        <div className="reel-meta"><strong id="reelTitle">{open ? r.title : ""}</strong><span id="reelCaption">{open ? r.caption || "" : ""}</span></div>
      </div>
      <button className="reel-nav next" id="reelNext" aria-label="Next video" onClick={() => step(1)}>›</button>
    </Modal>
  );
}

/* ---------------- photo lightbox ---------------- */
function Lightbox() {
  const { modal, setModal } = useSite();
  const lb = modal?.kind === "lightbox" ? modal : null;
  const step = (d: number) => lb && setModal({ ...lb, index: (lb.index + d + lb.srcs.length) % lb.srcs.length });
  const cur = lb?.srcs[lb.index];
  return (
    <Modal kind="lightbox" id="lightbox" label="Photo viewer" onStep={lb ? step : undefined}>
      <X />
      <button className="reel-nav prev" id="lbPrev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
      <img id="lbImg" src={cur?.src} alt={cur?.alt || ""} />
      <button className="reel-nav next" id="lbNext" aria-label="Next photo" onClick={() => step(1)}>›</button>
    </Modal>
  );
}

/* ---------------- menu viewer (menus + dress code) ---------------- */
const MENU_PAGES = [
  { src: "/assets/menus/cocktail-menu.jpg", en: "Cocktail Menu", es: "Menú de Cócteles" },
  { src: "/assets/menus/shots-menu.jpg", en: "Shots Menu", es: "Menú de Shots" },
  { src: "/assets/menus/bottle-service-menu.jpg", en: "Bottle Service Menu", es: "Menú de Servicio de Botella" },
  { src: "/assets/menus/dress-code.jpg", en: "Dress Code & Guest Standards", es: "Código de Vestimenta y Normas" }
];
function MenuViewer() {
  const { modal, setModal, lang } = useSite();
  const open = modal?.kind === "menu";
  const idx = open ? modal.index : 0;
  const pg = MENU_PAGES[idx], cap = pg[lang];
  const step = (d: number) => setModal({ kind: "menu", index: (idx + d + MENU_PAGES.length) % MENU_PAGES.length });
  return (
    <Modal kind="menu" id="menuViewer" label="Menu viewer" onStep={open ? step : undefined}>
      <X />
      <button className="reel-nav prev" id="mvPrev" aria-label="Previous menu" onClick={() => step(-1)}>‹</button>
      <figure className="mv-figure">
        <img id="mvImg" src={open ? pg.src : undefined} alt={"Zona Nea " + cap} />
        <figcaption id="mvCap">{cap}</figcaption>
      </figure>
      <button className="reel-nav next" id="mvNext" aria-label="Next menu" onClick={() => step(1)}>›</button>
    </Modal>
  );
}

/* ---------------- event inquiry form ---------------- */
const CATS = { social: "Social Celebration", corporate: "Corporate Event", rental: "Exclusive Venue Rental" } as const;
const REQUIRED = ["name", "phone", "email", "category", "date", "startTime", "endTime", "guests", "budget", "message"] as const;
const SERVICES: [string, string, string][] = [
  ["DJ and entertainment", "fm.s1", "DJ and entertainment"],
  ["Customized bar packages", "fm.s2", "Customized bar packages"],
  ["Decorations and event setup", "fm.s3", "Decorations and event setup"],
  ["Catering arrangements", "fm.s4", "Catering arrangements, subject to approval"],
  ["Special lighting or branding", "fm.s5", "Special lighting or branding"],
  ["Other requests", "fm.s6", "Other requests"]
];

function InquiryModal() {
  const { modal, lang, ui, inquiryType } = useSite();
  const open = modal?.kind === "inquiry";
  const form = useRef<HTMLFormElement>(null);
  const [invalid, setInvalid] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<{ kind: "" | "ok" | "err"; html: string }>({ kind: "", html: "" });
  const [sending, setSending] = useState(false);
  const mounted = useMounted();
  const todayKey = mounted ? keyOf(startOfToday()) : undefined;
  const tr = (k: string, en: string) => (lang === "es" && ES[k] != null ? ES[k] : en);

  // every time the pop-up opens: clear the status line, preset the category from the button used
  useEffect(() => {
    if (!open) return;
    setStatus({ kind: "", html: "" });
    const f = form.current; const type = inquiryType.type;
    if (!f || !type) return;
    (f.elements.namedItem("category") as HTMLSelectElement).value = CATS[type];
    setInvalid((s) => { const n = new Set(s); n.delete("category"); return n; });
    const venue = f.elements.namedItem("venue") as HTMLSelectElement;
    if (type === "rental" && venue.value === "Not applicable") venue.value = "Not sure yet";
  }, [open, inquiryType]);

  const cls = (n: string) => (invalid.has(n) ? "invalid" : undefined);
  const clear = (e: FormEvent) => {
    const n = (e.target as HTMLInputElement).name;
    if (invalid.has(n)) setInvalid((s) => { const x = new Set(s); x.delete(n); return x; });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    setStatus({ kind: "", html: "" });
    const bad = new Set<string>();
    let firstBad: HTMLElement | null = null;
    for (const n of REQUIRED) {
      const el = f.elements.namedItem(n) as HTMLInputElement;
      const v = el.value.trim();
      const isBad = !v || (n === "email" && !/^\S+@\S+\.\S+$/.test(v)) || (n === "phone" && v.replace(/\D/g, "").length < 7) || (n === "guests" && !(+v >= 1));
      if (isBad) { bad.add(n); firstBad ||= el; }
    }
    const age = f.elements.namedItem("age") as HTMLInputElement;
    if (!age.checked) bad.add("age");
    setInvalid(bad);
    if (firstBad) { setStatus({ kind: "err", html: ui.fillFields }); firstBad.focus(); return; }
    if (!age.checked) { setStatus({ kind: "err", html: ui.ageConfirm }); return; }

    const fd = new FormData(f);
    const data: Record<string, unknown> = Object.fromEntries(fd.entries());
    data.services = fd.getAll("services");
    data.age = true;
    data.lang = lang;
    setSending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("send failed");
      f.reset();
      setStatus({ kind: "ok", html: ui.sent });
    } catch {
      setStatus({ kind: "err", html: ui.failed });
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal kind="inquiry" id="inquiryModal" label="Event inquiry form">
      <div className="modal-card inquiry-card">
        <X />
        <form className="form" id="contactForm" noValidate ref={form} onSubmit={submit} onInput={clear} onChange={clear}>
          <T as="p" className="form-title" k="fm.title">Event Inquiry</T>
          <fieldset>
            <T as="legend" k="fm.contact">Your Details</T>
            <div className="form-row">
              <label><T k="fm.name">Full name</T><input name="name" required autoComplete="name" className={cls("name")} /></label>
              <label><span><T k="fm.org">Company or organization</T> <T as="em" k="fm.optional">(optional)</T></span><input name="organization" autoComplete="organization" /></label>
            </div>
            <div className="form-row">
              <label><T k="fm.phone">Phone number</T><input name="phone" type="tel" required autoComplete="tel" placeholder="(775) 000-0000" className={cls("phone")} /></label>
              <label><T k="fm.email">Email address</T><input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={cls("email")} /></label>
            </div>
          </fieldset>

          <fieldset>
            <T as="legend" k="fm.event">Your Event</T>
            <label><T k="fm.category">Event category</T>
              <select name="category" id="typeSelect" required className={cls("category")} defaultValue="">
                <option value="">{tr("fm.choose", "Select a category")}</option>
                <option value="Social Celebration">{tr("fm.cat1", "Social Celebration")}</option>
                <option value="Corporate Event">{tr("fm.cat2", "Corporate Event")}</option>
                <option value="Exclusive Venue Rental">{tr("fm.cat3", "Exclusive Venue Rental")}</option>
              </select>
            </label>
            <div className="form-row">
              <label><T k="fm.date">Preferred event date</T><input name="date" type="date" required min={todayKey} className={cls("date")} /></label>
              <label><span><T k="fm.alt">Alternative date</T> <T as="em" k="fm.optional">(optional)</T></span><input name="altDate" type="date" min={todayKey} /></label>
            </div>
            <div className="form-row">
              <label><T k="fm.start">Requested start time</T><input name="startTime" type="time" required className={cls("startTime")} /></label>
              <label><T k="fm.end">Requested end time</T><input name="endTime" type="time" required className={cls("endTime")} /></label>
            </div>
            <div className="form-row">
              <label><T k="fm.guests">Estimated guest count</T><input name="guests" type="number" min={1} inputMode="numeric" required className={cls("guests")} /></label>
              <label><T k="fm.venue">Full or partial venue rental</T>
                <select name="venue" defaultValue="Not applicable">
                  <option value="Not applicable">{tr("fm.venue0", "Not applicable")}</option>
                  <option value="Full venue">{tr("fm.venue1", "Full venue")}</option>
                  <option value="Partial venue">{tr("fm.venue2", "Partial venue")}</option>
                  <option value="Not sure yet">{tr("fm.venue3", "Not sure yet")}</option>
                </select>
              </label>
            </div>
            <label><T k="fm.budget">Estimated budget</T>
              <select name="budget" required className={cls("budget")} defaultValue="">
                <option value="">{tr("fm.budget0", "Select a range")}</option>
                <option value="Under $1,000">{tr("fm.budget1", "Under $1,000")}</option>
                <option value="$1,000 – $2,500">$1,000 – $2,500</option>
                <option value="$2,500 – $5,000">$2,500 – $5,000</option>
                <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                <option value="$10,000+">$10,000+</option>
                <option value="Not sure yet">{tr("fm.venue3", "Not sure yet")}</option>
              </select>
            </label>
          </fieldset>

          <fieldset>
            <T as="legend" k="fm.services">Additional services requested</T>
            <div className="checks">
              {SERVICES.map(([v, k, en]) => (
                <label className="check" key={v}><input type="checkbox" name="services" value={v} /> <T k={k}>{en}</T></label>
              ))}
            </div>
          </fieldset>

          <label><T k="fm.desc">Event description and special requests</T>
            <textarea name="message" rows={4} required className={cls("message")}
              placeholder={tr("fm.descPh", "Tell us about the occasion, the atmosphere you envision and any special requests.")} />
          </label>
          <input type="text" name="website_url" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label className={"check check-age" + (invalid.has("age") ? " invalid-box" : "")}>
            <input type="checkbox" name="age" required /> <T k="fm.age">I confirm that all attendees meet the applicable age requirements.</T>
          </label>
          <T as="p" className="disclaimer" k="fm.disclaimer">Submitting an event inquiry does not constitute a confirmed reservation, VIP table hold or venue rental agreement. All requests are subject to availability and management approval. Our team will contact you to discuss your event requirements and available options.</T>
          <button className="btn btn-ghost btn-block" type="submit" id="formBtn" disabled={sending}>
            {sending ? ui.sending : <T k="cta.request">Request an Event</T>}
          </button>
          <p className={"form-status" + (status.kind ? " " + status.kind : "")} id="formStatus" role="status" dangerouslySetInnerHTML={{ __html: status.html }} />
        </form>
      </div>
    </Modal>
  );
}

export function Modals() {
  return (
    <>
      <EventModal />
      <ReelModal />
      <Lightbox />
      <MenuViewer />
      <InquiryModal />
    </>
  );
}
