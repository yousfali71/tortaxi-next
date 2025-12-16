"use client";
import React, { useRef, memo } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import "./OffersPreview.css";
import ArrowBtn from "./components/ArrowBtn";
import OfferCard from "./components/OfferCard";
import { buildOffers } from "./data/offers";

function OffersPreview() {
  const { language } = useLanguage();

  // Texts for this section (EN/SV)
  const t = {
    line1:
      language === "SV"
        ? "Eller välj ett av våra erbjudanden!"
        : "Or choose one of our offers!",
    fixed: language === "SV" ? "Fast pris" : "Fixed price",
    book: language === "SV" ? "Boka" : "Book",
    details: language === "SV" ? "Detaljer" : "Details",
    startsFrom: language === "SV" ? "Pris från" : "Price starts from",
    switchDirAria:
      language === "SV" ? "Byt riktning för rutten" : "Switch route direction",
    // NEW: “Pay the driver later”
    payLater:
      language === "SV" ? "Betala föraren senare" : "Pay the driver later",
  };

  const offers = buildOffers(t, language);

  // Native slider (no effects): scroll the track by viewport step
  const trackRef = useRef(null);
  const scrollByStep = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.9);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      className="offers-preview my-4 py-4"
      aria-labelledby="offers-heading"
    >
      <div className="container">
        <header className="offers-header text-center mb-3">
          <p className="offers-eyebrow mb-1">{t.line1}</p>
          <h2 id="offers-heading" className="offers-fixed">
            {t.fixed}
          </h2>
        </header>

        <div className="offer-viewport">
          <ArrowBtn
            side="left"
            aria="Previous"
            onClick={() => scrollByStep(-1)}
          />
          <ArrowBtn side="right" aria="Next" onClick={() => scrollByStep(1)} />

          <div
            ref={trackRef}
            id="offers-track"
            className="offer-track"
            role="list"
            aria-live="polite"
          >
            {offers.map((o) => (
              <OfferCard key={o.id} o={o} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(OffersPreview);
