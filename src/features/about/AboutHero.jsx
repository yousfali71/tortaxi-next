"use client";
// src/features/about/AboutHeroSection.jsx
import React from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";
import "./AboutHeroSection.css";

export default function AboutHeroSection({ showCta = false }) {
  const { language } = useLanguage();
  const router = useRouter();

  const handleClick = () => {
    const formSection = document.getElementById("booking-form");
    if (formSection) formSection.scrollIntoView({ behavior: "smooth" });
    else router.push("/#booking");
  };

  return (
    <header
      className="hero-section hero--with-image"
      role="banner"
      aria-labelledby="about-hero-title"
      style={{
        backgroundImage: `url(/assets/about/hero-bg.webp)`,
        // desktop defaults (mobile overrides in CSS)
        "--bg-pos": "70% center",
        "--bg-size": "cover",
      }}
    >
      {/* overlays stay behind content */}
      <div className="about-hero__overlay" aria-hidden="true" />
      <div className="about-hero__scrim-left" aria-hidden="true" />

      <div className="container position-relative h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-7">
            <div className="hero-copy">
              <h1 id="about-hero-title" className="hero-title fw-bold mb-4">
                {texts[language].about}
              </h1>

              <div className="hero-text-content">
                <p className="hero-subtitle">
                  {texts[language].aboutHeroDescription1}{" "}
                  {texts[language].aboutHeroBtnHighlight2}
                </p>
                <p className="hero-subtitle">
                  {texts[language].aboutHeroBtnHighlight3}{" "}
                  {texts[language].aboutHeroBtnHighlight4},{" "}
                  {texts[language].aboutHeroBtnHighlight5}{" "}
                  {texts[language].aboutHeroBtnHighlight6}
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-5 d-none d-lg-flex justify-content-center align-items-center">
            <div className="hero-logo-container">
              <img
                src="/assets/mobile-logo.svg"
                alt="Tor Taxi Logo"
                className="hero-logo"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
