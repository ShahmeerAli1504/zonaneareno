import { T, Reveal } from "./T";
import { NextUp, MenuOpenButton, Year, CatGroup } from "./ClientBits";
import { LOGO_SRCSET } from "./Nav";

/* ================= HERO ================= */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero-marble" aria-hidden="true" />
      {/* leaves cut from the hero artwork, swaying over the marble */}
      <div className="leaf-layer leaf-l" aria-hidden="true" />
      <div className="leaf-layer leaf-r" aria-hidden="true" />
      <div className="hero-shade" />
      <span className="jungle jungle-l" aria-hidden="true" />
      <span className="jungle jungle-r" aria-hidden="true" />
      <div className="hero-inner">
        <T as="p" className="eyebrow" k="hero.eyebrow">Downtown Reno · 21+ · Thursday – Sunday</T>
        <span className="rule rule-lux" aria-hidden="true"><i /></span>
        <h1 className="hero-title">
          <span className="gold-3d" data-text="Zona Nea">Zona Nea</span>
          <span className="hero-lounge">Latin Lounge</span>
        </h1>
        <p className="script hero-casa"><span className="gold-script" data-text="La Casa del Perreo">La Casa del Perreo</span></p>
        <svg className="swoosh" viewBox="0 0 400 24" aria-hidden="true">
          <defs>
            <linearGradient id="sw" x1="0" x2="1">
              <stop offset="0" stopColor="#f1cd6a" stopOpacity="0" /><stop offset=".5" stopColor="#fff6cf" /><stop offset="1" stopColor="#f1cd6a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M10 18 Q200 -4 390 18 Q200 6 10 18Z" fill="url(#sw)" />
        </svg>
        <T as="p" className="hero-claim" k="hero.claim">Beyond Nightlife. An Experience.</T>
        <T as="p" className="hero-tag" k="hero.tag">Latin rhythms. Signature cocktails. Premium bottle service. Unforgettable nights.</T>
        <span className="rule rule-lux" aria-hidden="true"><i /></span>
        <div className="hero-actions hero-actions-lux">
          <a href="#events" className="btn btn-lux btn-lux-gold"><T k="cta.discover">Discover Upcoming Events</T></a>
          <a href="#request" className="btn btn-lux btn-lux-emerald"><T k="cta.request">Request an Event</T></a>
        </div>
        <NextUp />
      </div>
      <a href="#experience" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  );
}

/* ================= MARQUEE ================= */
function TickerItems({ hidden }: { hidden?: boolean }) {
  const a = hidden ? { "aria-hidden": true } : {};
  return (
    <>
      <span {...a}>La Casa del Perreo</span><i {...a}>✦</i>
      <span {...a}>Reggaetón</span><i {...a}>✦</i>
      <span {...a}>Perreo</span><i {...a}>✦</i>
      <span {...a}>Salsa</span><i {...a}>✦</i>
      <span {...a}>Bachata</span><i {...a}>✦</i>
      <T k="tick.cocktails" {...a}>Signature Cocktails</T><i {...a}>✦</i>
      <T k="tick.bottle" {...a}>Bottle Service</T><i {...a}>✦</i>
      <T k="tick.private" {...a}>Private Events</T><i {...a}>✦</i>
      <span {...a}>21+</span><i {...a}>✦</i>
    </>
  );
}
export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      {/* rendered twice for a seamless loop */}
      <div className="ticker-track" id="tickerTrack"><TickerItems /><TickerItems hidden /></div>
    </div>
  );
}

/* ================= THE EXPERIENCE ================= */
const FEATURES = [
  { n: 1, label: "The Dance Floor", title: "Feel the Rhythm.", text: "Immerse yourself in the sounds of Latin music, dynamic lighting and the unmistakable energy of our dance floor.",
    icon: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></> },
  { n: 2, label: "Signature Cocktails", title: "Crafted to Impress.", text: "Discover our signature cocktails, premium spirits and tropical flavors inspired by Latin culture.",
    icon: <><path d="M5 3h14l-7 9z" /><path d="M12 12v8" /><path d="M8 21h8" /></> },
  { n: 3, label: "Latin DJs & Entertainment", title: "The Sound of Zona Nea.", text: "Experience resident and guest DJs bringing together the best of reggaetón, perreo, salsa, bachata and Latin nightlife.",
    icon: <><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><rect x="2" y="14" width="5" height="7" rx="1.5" /><rect x="17" y="14" width="5" height="7" rx="1.5" /></> },
  { n: 4, label: "Themed Events", title: "Every Night Tells a Different Story.", text: "Discover immersive themed experiences, special performances and unforgettable celebrations.",
    icon: <path d="M12 2l2.6 6.3L21 9l-5 4.4L17.5 20 12 16.6 6.5 20 8 13.4 3 9l6.4-.7z" /> }
];

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <span className="jungle jungle-r jsec-r" aria-hidden="true" />
      <div className="wrap about-grid">
        <Reveal className="about-media">
          <figure className="frame-gold">
            <img src="/assets/img/entrance.jpg" alt="The marquee entrance of Zona Nea Latin Lounge" loading="lazy" />
          </figure>
          <figure className="about-float">
            <img src="/assets/img/dj-live.jpg" alt="DJ performing live at Zona Nea Latin Lounge" loading="lazy" />
          </figure>
        </Reveal>
        <Reveal className="about-copy">
          <T as="p" className="kicker" k="exp.kicker">The Experience</T>
          <T as="h2" className="h2" k="exp.title">Where Latin Culture <span className="foil">Meets Nightlife</span></T>
          <T as="p" className="lead" k="exp.p1">Located in the heart of downtown Reno, Zona Nea Latin Lounge brings together the energy of Latin music, handcrafted cocktails, premium bottle service and immersive entertainment.</T>
          <T as="p" k="exp.p2">From reggaetón and perreo to salsa and bachata, every night celebrates our culture through music, atmosphere and unforgettable experiences.</T>
          <T as="p" className="accent-line" k="exp.p3">Discover a destination where vibrant Latin culture meets elevated nightlife.</T>
          <ul className="stats">
            <li><T as="strong" k="stat.1a">Thu – Sun</T><T k="stat.1b">Four nights a week</T></li>
            <li><strong>21+</strong><T k="stat.2b">Valid ID required</T></li>
            <li><T as="strong" k="stat.3a">Downtown</T><T k="stat.3b">Reno, Nevada</T></li>
          </ul>
        </Reveal>
      </div>

      <div className="wrap features">
        {FEATURES.map((f) => (
          <Reveal as="article" className="feature" key={f.n}>
            <span className="f-ico" aria-hidden="true"><svg viewBox="0 0 24 24">{f.icon}</svg></span>
            <T as="p" className="f-label" k={`f${f.n}.label`}>{f.label}</T>
            <T as="h3" k={`f${f.n}.title`}>{f.title}</T>
            <T as="p" k={`f${f.n}.text`}>{f.text}</T>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= COCKTAILS & BOTTLE SERVICE ================= */
const MENU_CARDS = [
  { key: "c", i: 0, aria: "Open the cocktail menu", tag: "Handcrafted · From $15", title: "Cocktails",
    text: "Sin Miedo, signature drinks and the classics — tropical flavors inspired by Latin culture.",
    icon: <><path d="M5 5h14l-7 8z" /><path d="M12 13v6" /><path d="M8.5 19.5h7" /><circle cx="14.5" cy="7.5" r="1" /></> },
  { key: "s", i: 1, aria: "Open the shots menu", tag: "Featured & Classic · From $7", title: "Shots & Beer",
    text: "Featured shots, house favorites, straight liquor, beer, seltzers and more.",
    icon: <><path d="M7 5h10l-1.6 14H8.6z" /><path d="M7.6 10h8.8" /></> },
  { key: "b", i: 2, aria: "Open the bottle service menu", tag: "VIP · 750 ml Bottles", title: "Bottle Service",
    text: "Tequila, mezcal, whiskey, vodka, cognac, rum and aguardiente, presented at your VIP section.",
    icon: <><path d="M10 3h4v4l2 3v10.5a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5V10l2-3z" /><path d="M8 13h8v4H8z" /></> }
];

export function BottleService() {
  return (
    <section className="section bottle-sec" id="bottle-service">
      <div className="bottle-bg" style={{ backgroundImage: "url('/assets/img/light-show.jpg')" }} />
      <span className="jungle jungle-l jsec-l" aria-hidden="true" />
      <div className="wrap">
        <div className="bottle-grid">
          <Reveal className="bottle-copy">
            <T as="p" className="kicker" k="bs.kicker">Cocktails &amp; Bottle Service</T>
            <T as="h2" className="h2" k="bs.title">Elevate <span className="foil">Your Night</span></T>
            <T as="p" className="lead" k="bs.p">Discover our premium selection of spirits, handcrafted cocktails and elevated bottle service. Experience the energy of Zona Nea from one of our VIP sections.</T>
            <T as="a" href="#menus" className="btn btn-gold" k="bs.cta">Explore Our Menus</T>
          </Reveal>
          <Reveal as="aside" className="policy" aria-labelledby="policyTitle">
            <T as="p" className="policy-kicker" k="pol.kicker">Please Note</T>
            <T as="h3" id="policyTitle" k="pol.title">VIP Seating Policy</T>
            <T as="p" k="pol.p1">VIP tables are available on a first-come, first-served basis and are subject to availability upon arrival. Tables are not reserved or held in advance unless specifically approved by management.</T>
            <T as="p" k="pol.p2">Submitting an event inquiry does not guarantee VIP seating, table availability or priority entry.</T>
          </Reveal>
        </div>

        <div className="menus" id="menus">
          <Reveal className="sec-head">
            <T as="p" className="kicker" k="menu.kicker">Our Menus</T>
            <T as="h2" className="h2 h2-sm" k="menu.title">Cocktails, Shots &amp; <span className="foil">Bottle Service</span></T>
            <T as="p" className="sec-sub" k="menu.sub">Tap a menu to open it.</T>
          </Reveal>
          <div className="menu-cards">
            {MENU_CARDS.map((m) => (
              <Reveal as="article" className="menu-card" key={m.key}>
                <span className="menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{m.icon}</svg></span>
                <T as="p" className="menu-tag" k={`menu.${m.key}.tag`}>{m.tag}</T>
                <T as="h3" k={`menu.${m.key}.title`}>{m.title}</T>
                <T as="p" k={`menu.${m.key}.text`}>{m.text}</T>
                <MenuOpenButton index={m.i} className="btn btn-gold btn-sm menu-open" aria={m.aria} k="menu.open">View Menu</MenuOpenButton>
              </Reveal>
            ))}
          </div>
          <T as="p" reveal className="disclosure" k="menu.fees"><strong>Pricing &amp; Fees:</strong> Menu prices are cash prices; card payments are subject to taxes and fees. All VIP tables are subject to a 20% service fee. All bottles are 750 ml. Menu items, prices and availability are subject to change. Must be 21+ to purchase or consume alcohol. Please drink responsibly.</T>
        </div>
      </div>
    </section>
  );
}

/* ================= PRIVATE EVENTS & VENUE RENTALS ================= */
const CATS = [
  { n: 1, type: "social", title: "Social Celebrations", desc: "Celebrate life's special moments in an unforgettable atmosphere.", btn: "Request a Celebration",
    list: ["Birthday celebrations", "Bachelor and bachelorette parties", "Anniversaries", "Graduation celebrations", "Special group occasions", "Customized decorations and entertainment upon request"] },
  { n: 2, type: "corporate", title: "Corporate Events", desc: "Take your next company event beyond the ordinary with a distinctive venue, elevated hospitality and customized entertainment.", btn: "Request a Corporate Event",
    list: ["Company holiday parties", "Employee appreciation events", "Corporate celebrations", "Networking receptions", "Brand launches", "Business and team gatherings"] },
  { n: 3, type: "rental", title: "Exclusive Venue Rentals", desc: "Make Zona Nea your own with a customized private event experience tailored to your occasion.", btn: "Request a Rental Quote",
    list: ["Full venue rentals", "Partial venue rentals", "Exclusive private parties", "Customized bar packages", "DJ and entertainment options", "Professional lighting and event setup"] }
];

export function PrivateEvents() {
  return (
    <section className="section private-sec" id="private-events">
      <span className="jungle jungle-r jsec-r" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="sec-head">
          <T as="p" className="kicker" k="pe.kicker">Private Events &amp; Venue Rentals</T>
          <T as="h2" className="h2" k="pe.title">Extraordinary Events <span className="foil">Begin Here</span></T>
          <T as="p" className="sec-sub" k="pe.sub">Transform Zona Nea into the setting for your next unforgettable occasion. From intimate celebrations to exclusive corporate gatherings, our venue offers a distinctive atmosphere, customizable bar service, professional entertainment and personalized event experiences.</T>
        </Reveal>
        <CatGroup>
          {CATS.map((c) => (
            <div key={c.n}>
              <T as="h3" k={`c${c.n}.title`}>{c.title}</T>
              <T as="p" className="cat-desc" k={`c${c.n}.desc`}>{c.desc}</T>
              <T as="ul" k={`c${c.n}.list`}>{c.list.map((li) => <li key={li}>{li}</li>)}</T>
              <T as="a" href="#request" className="btn btn-ghost" data-type={c.type} k={`c${c.n}.btn`}>{c.btn}</T>
            </div>
          ))}
        </CatGroup>
        <T as="p" reveal className="cat-note" k="pe.note">All services and event arrangements are subject to availability, management approval and individual pricing. Management will review each request and provide a customized proposal.</T>
      </div>
    </section>
  );
}

/* ================= EVENT INQUIRY (section) ================= */
const MailIco = () => <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
export function RequestSection() {
  return (
    <section className="section contact-sec" id="request">
      <span className="jungle jungle-l jsec-l" aria-hidden="true" />
      <div className="wrap contact-grid">
        <Reveal className="contact-copy">
          <T as="p" className="kicker" k="rq.kicker">Event Inquiries</T>
          <T as="h2" className="h2" k="rq.title">Let&apos;s Create Something <span className="foil">Unforgettable.</span></T>
          <T as="p" className="lead" k="rq.lead">Connect with our team to inquire about celebrations, corporate gatherings and exclusive venue rentals.</T>
          <ul className="contact-points">
            <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg></span><div><strong>434 N Virginia St</strong><br />Reno, NV 89501</div></li>
            <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span><div><T as="strong" k="rq.days">Thursday – Sunday</T><br /><T k="rq.hours">Hours vary by event</T></div></li>
            <li><span aria-hidden="true"><MailIco /></span><div><strong>Email</strong><br /><a href="mailto:zona.nea.nvops@gmail.com">zona.nea.nvops@gmail.com</a></div></li>
            <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" /></svg></span><div><strong>Instagram</strong><br /><a href="https://ig.me/m/zonaneareno" target="_blank" rel="noopener">@zonaneareno</a></div></li>
          </ul>
        </Reveal>
        <Reveal className="inquiry-cta">
          <T as="p" className="form-title" k="fm.title">Event Inquiry</T>
          <T as="p" k="fm.ctaText">Tell us about your celebration, corporate event or venue rental. It only takes a couple of minutes.</T>
          <T as="button" type="button" className="btn btn-gold btn-block" data-open-inquiry="" k="fm.openBtn">Open the Inquiry Form</T>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= DRESS CODE ================= */
const DRESS: [string, string, string?][] = [
  ["dc.l1", "No excessively baggy attire"],
  ["dc.l2", "No masks or face-concealing attire"],
  ["dc.l3", "No oversized jackets"],
  ["dc.l4", "No athletic attire", "Including gym wear, sweatpants, joggers or track pants."],
  ["dc.l5", "No backpacks allowed"],
  ["dc.l6", "No outside food or drinks"],
  ["dc.l7", "No prohibited items", "Including guns, knives, tasers or illegal drugs. Possession will result in denied entry or removal."]
];
export function DressCode() {
  return (
    <section className="section dress-sec" id="dress-code">
      <span className="jungle jungle-r jsec-r" aria-hidden="true" />
      <div className="wrap dress-grid dress-solo">
        <Reveal className="dress-copy">
          <T as="p" className="kicker" k="dc.kicker">Dress Code</T>
          <T as="h2" className="h2" k="dc.title">Dress Code &amp; <span className="foil">Guest Standards</span></T>
          <T as="p" className="lead" k="dc.lead">Come dressed to enjoy the Zona Nea experience — clean, stylish and ready for a night out.</T>
          <ul className="dress-list">
            {DRESS.map(([k, b, s]) => <T as="li" key={k} k={k}><b>{b}</b>{s && <span>{s}</span>}</T>)}
          </ul>
          <div className="dress-note">
            <T as="h3" k="dc.hyg.t">Hygiene Matters</T>
            <T as="p" k="dc.hyg.p">Please arrive with clean clothing and good personal hygiene. Strong, unpleasant odors may result in denied entry.</T>
          </div>
          <MenuOpenButton index={3} className="btn btn-ghost dress-open" k="dc.open">View the Dress Code Board</MenuOpenButton>
          <T as="p" className="fine" k="dc.fine">Management reserves the right to deny entry to guests who do not meet these standards. Please respect our door and security staff.</T>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= VISIT US ================= */
export function Visit() {
  return (
    <section className="section visit-sec" id="visit">
      <div className="wrap visit-grid">
        <Reveal className="map">
          <iframe title="Map to Zona Nea Latin Lounge" src="https://www.google.com/maps?q=434+N+Virginia+St,+Reno,+NV+89501&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
        <Reveal className="visit-copy">
          <T as="p" className="kicker" k="vs.kicker">Visit Us</T>
          <T as="h2" className="h2" k="vs.title">Your Night <span className="foil">Begins Here.</span></T>
          <T as="p" className="lead" k="vs.lead">Discover Zona Nea Latin Lounge in the heart of downtown Reno.</T>
          <p className="address">434 N Virginia St, Reno, NV 89501</p>
          <dl className="hours">
            {([["d.thu", "Thursday"], ["d.fri", "Friday"], ["d.sat", "Saturday"], ["d.sun", "Sunday"]] as const).map(([k, d]) => (
              <div key={k}><T as="dt" k={k}>{d}</T><T as="dd" k="d.open">Open</T></div>
            ))}
            <div className="closed"><T as="dt" k="d.mw">Monday – Wednesday</T><T as="dd" k="d.private">Private events only</T></div>
          </dl>
          <T as="p" className="fine" k="vs.fine">Hours vary by event — please see the events calendar. 21+ with valid ID. Please review our <a href="#dress-code">dress code</a> before you arrive.</T>
          <div className="hero-actions">
            <T as="a" className="btn btn-ghost" href="https://www.google.com/maps/dir//434+N+Virginia+St,+Reno,+NV+89501" target="_blank" rel="noopener" k="vs.dir">Get Directions</T>
            <T as="a" className="btn btn-ghost" href="#request" k="cta.request">Request an Event</T>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
export function Footer() {
  return (
    <footer className="footer">
      <span className="jungle jungle-r jsec-foot" aria-hidden="true" />
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <img src="/assets/img/logo-wide.webp?v=20261203b" srcSet={LOGO_SRCSET} sizes="210px" alt="Zona Nea Latin Lounge" width={960} height={450} loading="lazy" />
          <p className="script">La Casa del Perreo</p>
        </div>
        <div>
          <T as="h4" k="ft.explore">Explore</T>
          <T as="a" href="#experience" k="nav.experience">The Experience</T>
          <T as="a" href="#events" k="nav.events">Upcoming Events</T>
          <T as="a" href="#bottle-service" k="nav.bottle">Cocktails &amp; Bottle Service</T>
          <T as="a" href="#private-events" k="nav.private">Private Events &amp; Venue Rentals</T>
          <T as="a" href="#gallery" k="nav.gallery">Gallery</T>
          <T as="a" href="#menus" k="ft.menus">Menus</T>
          <T as="a" href="#dress-code" k="ft.dress">Dress Code</T>
        </div>
        <div>
          <T as="h4" k="ft.follow">Follow</T>
          <a href="https://www.instagram.com/zonaneareno/" target="_blank" rel="noopener">Instagram · @zonaneareno</a>
          <a href="https://www.tiktok.com/@zonanea.reno" target="_blank" rel="noopener">TikTok · @zonanea.reno</a>
        </div>
        <div>
          <T as="h4" k="nav.visit">Visit Us</T>
          <p>434 N Virginia St<br />Reno, NV 89501<br /><T k="ft.days">Thursday – Sunday · 21+</T></p>
          <T as="a" href="#request" className="btn btn-gold btn-sm foot-cta" k="cta.request">Request an Event</T>
        </div>
      </div>
      <div className="wrap foot-base">
        <span>© <Year /> Zona Nea Latin Lounge. <T k="ft.resp">21+ only. Please drink responsibly.</T></span>
        <span>Website by <a href="https://www.nexoradigital.live" target="_blank" rel="noopener">Nexora Digital</a></span>
      </div>
    </footer>
  );
}
