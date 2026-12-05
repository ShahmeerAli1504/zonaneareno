"use client";

import { createElement, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { ES } from "@/lib/i18n";
import { useSite } from "./SiteProvider";

type Props = {
  /** translation key in lib/i18n.ts (English is the children) */
  k?: string;
  as?: ElementType;
  /** fade + rise into view on scroll (the original `.reveal` behaviour) */
  reveal?: boolean;
  className?: string;
  children?: ReactNode;
  // any other DOM attribute / handler is passed straight through to the element
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [attr: string]: any;
};

/**
 * Translatable element. Renders its English children, or the Spanish HTML for `k`
 * when the site is in Spanish. Carries `data-i18n` so the language cross-fade CSS applies.
 */
export function T({ k, as = "span", reveal, className, children, ...rest }: Props) {
  const { lang } = useSite();
  const shown = useReveal(!!reveal);
  const cls = [className, reveal && "reveal", reveal && shown.visible && "in"].filter(Boolean).join(" ") || undefined;
  const es = k && lang === "es" ? ES[k] : undefined;
  const props: Record<string, unknown> = { ...rest, className: cls, ref: reveal ? shown.ref : undefined };
  if (k) props["data-i18n"] = k;
  if (es != null) return createElement(as, { ...props, dangerouslySetInnerHTML: { __html: es } });
  return createElement(as, props, children);
}

/** Wrapper that only adds the scroll reveal (no translation). */
export function Reveal({ as = "div", className, children, ...rest }: Omit<Props, "k" | "reveal">) {
  return <T as={as} reveal className={className} {...rest}>{children}</T>;
}

function useReveal(enabled: boolean) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!enabled || !ref.current) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver((ents) => {
      if (ents.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [enabled]);
  return { ref, visible };
}
