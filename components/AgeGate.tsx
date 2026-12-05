"use client";

import { useState } from "react";
import { LOGO_SVG_INNER } from "./logoMarkup";
import { LangSwitch } from "./LangSwitch";
import { store, useSite } from "./SiteProvider";
import { T } from "./T";

export function AgeGate() {
  const { gateOpen, setGateOpen } = useSite();
  const [fading, setFading] = useState(false);

  const enter = () => {
    store.set("zona-21", "yes");
    setFading(true);
    window.setTimeout(() => { setGateOpen(false); setFading(false); }, 480);
  };

  return (
    <div
      className="age-gate" id="ageGate" role="dialog" aria-modal="true" aria-labelledby="ageTitle"
      hidden={!gateOpen}
      style={fading ? { transition: "opacity .5s", opacity: 0 } : undefined}
    >
      <div className="leaf-layer leaf-l" aria-hidden="true" />
      <div className="leaf-layer leaf-r" aria-hidden="true" />
      <div className="age-card">
        <LangSwitch className="age-lang" />
        <svg
          className="age-logo" xmlns="http://www.w3.org/2000/svg" viewBox="130 160 1280 600" role="img"
          aria-label="Zona Nea Latin Lounge" dangerouslySetInnerHTML={{ __html: LOGO_SVG_INNER }}
        />
        <span className="rule" aria-hidden="true"><i /></span>
        <T as="h2" id="ageTitle" k="age.title">Welcome</T>
        <T as="p" className="age-q" k="age.q">You must be <strong>21 or older</strong> to enter this website.</T>
        <div className="age-actions">
          <T as="button" className="btn btn-gold" id="ageYes" k="age.yes" onClick={enter}>I Am 21 or Older · Enter</T>
          <T as="a" className="btn btn-ghost" href="https://www.google.com" rel="nofollow" k="age.no">Exit</T>
        </div>
        <T as="small" k="age.fine">Valid government-issued ID required upon entry. Please drink responsibly.</T>
      </div>
    </div>
  );
}
