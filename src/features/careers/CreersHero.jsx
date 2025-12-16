// src/features/careers/CareersHero.jsx
import React from "react";

export default function CareersHero({ title, sub }) {
  return (
    <header className="career-hero">
      <div className="container hero-inner">
        <h1 className="hero-title">{title}</h1>
        <p className="hero-sub">{sub}</p>
      </div>
      <div className="checkbar" aria-hidden="true" />
    </header>
  );
}
