"use client";

import { useSite } from "./SiteProvider";

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useSite();
  return (
    <div className={["lang-switch", className].filter(Boolean).join(" ")} role="group" aria-label="Language">
      {(["en", "es"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} className={lang === l ? "on" : undefined} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
