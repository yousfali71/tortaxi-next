// src/components/OffersPreview/components/Dots.jsx
import React from "react";

export default function Dots({ pages, active }) {
  return (
    <div className="carousel-dots" role="group" aria-label="Carousel progress">
      {Array.from({ length: pages }).map((_, i) => (
        <span
          key={i}
          className={`dot ${i === active ? "active" : ""}`}
          aria-current={i === active ? "true" : undefined}
          aria-label={`Slide ${i + 1} of ${pages}`}
        />
      ))}
    </div>
  );
}
