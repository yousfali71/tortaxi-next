import React from "react";
import "../OffersPreview.css";

export default function RouteSwap({ onSwap, ariaLabel = "Reverse route" }) {
  return (
    <div
      className="route-swap d-inline-flex align-items-center justify-content-center"
      role="button"
      aria-label={ariaLabel}
      title="Reverse route"
      onClick={onSwap}
    >
      <span aria-hidden="true">⇄</span>
    </div>
  );
}
