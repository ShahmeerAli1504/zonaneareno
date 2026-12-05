"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { UI_ALL, type Lang, type UIStrings } from "@/lib/i18n";
import type { ZonaEvent } from "@/lib/events";

export type InquiryType = "social" | "corporate" | "rental";

export type ModalState =
  | { kind: "event"; event: ZonaEvent & { special?: boolean; weekly?: boolean } }
  | { kind: "reel"; index: number }
  | { kind: "lightbox"; srcs: { src: string; alt: string }[]; index: number }
  | { kind: "menu"; index: number }
  | { kind: "inquiry" }
  | null;

type SiteCtx = {
  lang: Lang;
  ui: UIStrings;
  setLang: (l: Lang) => void;
  modal: ModalState;
  setModal: (m: ModalState) => void;
  closeModal: () => void;
  openInquiry: (type?: InquiryType) => void;
  /** category preset requested by the last "Request a …" button (consumed by the form) */
  inquiryType: { type?: InquiryType; n: number };
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  gateOpen: boolean;
  setGateOpen: (v: boolean) => void;
};

const Ctx = createContext<SiteCtx | null>(null);

export const useSite = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSite must be used inside <SiteProvider>");
  return c;
};

export const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};

const TITLE = "Zona Nea Latin Lounge · La Casa del Perreo · Reno, NV";

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [modal, setModalState] = useState<ModalState>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<{ type?: InquiryType; n: number }>({ n: 0 });
  const lastFocus = useRef<HTMLElement | null>(null);

  // restore language + age-gate state on first load
  useEffect(() => {
    if (store.get("zona-lang") === "es") setLangState("es");
    if (store.get("zona-21") !== "yes") setGateOpen(true);
  }, []);

  const setLang = useCallback((next: Lang) => {
    if (next === lang) return;
    store.set("zona-lang", next);
    document.body.classList.add("lang-swap");
    window.setTimeout(() => {
      setLangState(next);
      document.body.classList.remove("lang-swap");
    }, 220);
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TITLE;
  }, [lang]);

  const setModal = useCallback((m: ModalState) => {
    setModalState((prev) => {
      if (!prev && m) lastFocus.current = document.activeElement as HTMLElement | null;
      return m;
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState(null);
    const el = lastFocus.current;
    if (el && typeof el.focus === "function") el.focus({ preventScroll: true });
  }, []);

  const openInquiry = useCallback((type?: InquiryType) => {
    setMenuOpen(false);
    setInquiryType((p) => ({ type, n: p.n + 1 }));
    setModal({ kind: "inquiry" });
  }, [setModal]);

  // any link to #request (nav, hero, footer, floating button, "Request a …" cards) opens the inquiry pop-up
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('a[href="#request"], [data-open-inquiry]');
      if (!t) return;
      e.preventDefault();
      openInquiry((t.dataset.type as InquiryType | undefined) || undefined);
    };
    document.addEventListener("click", onClick);
    if (location.hash === "#request" || location.hash === "#inquiry") openInquiry();
    return () => document.removeEventListener("click", onClick);
  }, [openInquiry]);

  // one scroll lock for the age gate, the mobile menu and every pop-up
  useEffect(() => {
    document.body.classList.toggle("locked", gateOpen || menuOpen || !!modal);
  }, [gateOpen, menuOpen, modal]);

  const value = useMemo<SiteCtx>(() => ({
    lang, ui: UI_ALL[lang], setLang, modal, setModal, closeModal, openInquiry, inquiryType,
    menuOpen, setMenuOpen, gateOpen, setGateOpen
  }), [lang, setLang, modal, setModal, closeModal, openInquiry, inquiryType, menuOpen, gateOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
