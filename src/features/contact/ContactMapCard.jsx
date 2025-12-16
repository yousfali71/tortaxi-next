import React from "react";

export default function ContactMapCard({ phoneE164 }) {
  return (
    <div className="map-card white-bg" aria-label="Sweden service area map">
      <img
        src="/assets/about/sweden-map.webp"
        alt="Sweden map"
        className="sweden-map"
      />

      {/* Buttons *inside* the card: left + right */}
    </div>
  );
}
