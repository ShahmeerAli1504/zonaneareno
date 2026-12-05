"use client";

import { useEffect, useState } from "react";
import { LangSwitch } from "./LangSwitch";
import { useSite } from "./SiteProvider";
import { T } from "./T";

const LINKS: [string, string, string][] = [
  ["#experience", "nav.experience", "The Experience"],
  ["#events", "nav.events", "Upcoming Events"],
  ["#bottle-service", "nav.bottle", "Cocktails & Bottle Service"],
  ["#private-events", "nav.private", "Private Events & Venue Rentals"],
  ["#gallery", "nav.gallery", "Gallery"],
  ["#visit", "nav.visit", "Visit Us"]
];

export const LOGO_SRCSET = "/assets/img/logo-wide-sm.webp?v=20261203b 480w, /assets/img/logo-wide.webp?v=20261203b 960w, /assets/img/logo-wide-xl.webp?v=20261203b 1440w";

export function Nav() {
  const { menuOpen, setMenuOpen, modal } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section in view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) setActive("#" + en.target.id);
    }), { rootMargin: "-45% 0px -50% 0px" });
    LINKS.forEach(([href]) => { const s = document.querySelector(href); if (s) spy.observe(s); });
    return () => spy.disconnect();
  }, []);

  // Escape closes the mobile menu (pop-ups handle their own Escape)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && menuOpen && !modal) setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, modal, setMenuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")} id="nav">
      <a href="#top" className="nav-brand" aria-label="Zona Nea Latin Lounge — home">
        <img className="nav-logo" src="/assets/img/logo-wide.webp?v=20261203b" srcSet={LOGO_SRCSET} sizes="160px" alt="" width={960} height={450} />
      </a>
      <nav className={"nav-links" + (menuOpen ? " open" : "")} id="navLinks" aria-label="Main">
        <T as="a" href="#top" k="nav.home" onClick={close}>Home</T>
        {LINKS.map(([href, k, label]) => (
          <T key={href} as="a" href={href} k={k} onClick={close} className={active === href ? "active" : undefined}>{label}</T>
        ))}
        <T as="a" href="#request" className="btn btn-gold btn-sm nav-cta" k="cta.request">Request an Event</T>
      </nav>
      <div className="nav-right">
        <T as="a" href="#request" className="btn btn-gold btn-sm bar-cta" k="cta.request">Request an Event</T>
        <LangSwitch />
        <button className="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
