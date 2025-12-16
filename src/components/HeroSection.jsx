"use client";
import React from "react";
import { useRouter } from "next/navigation";
import "./HeroSection.css";
import texts from "../lang/texts";
import { useLanguage } from "../hooks/useLanguage";

function HeroSection() {
  const { language } = useLanguage();
  const router = useRouter();

  // Fallbacks to avoid missing-key flashes during language changes
  const base = texts.EN || {};
  const cur = texts[language] || {};
  const t = { ...base, ...cur };

  const {
    heroTitlePre = "Reserve your ride",
    heroTitleHighlight = "now",
    heroTitlePost = "",
    heroDescription = "Ride comfortably with Tor Taxi in Göteborg.",
    heroBtnPre = "Book",
    heroBtnHighlight = "TAXI",
    heroBtnPost = "For Your Ride",
  } = t;

  const isAuthenticated = false;

  const handleClick = () => {
    if (isAuthenticated) {
      router.push("/location");
    } else {
      const formSection = document.getElementById("booking-form");
      if (formSection) formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className="hero hero--light py-5"
      role="banner"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-10">
            <h1 id="hero-title" className="hero__title fw-bold mb-3">
              {heroTitlePre}{" "}
              <span className="hero__highlight">{heroTitleHighlight}</span>{" "}
              {heroTitlePost}
            </h1>

            <p className="hero__subtitle mb-4">{heroDescription}</p>

            <button
              type="button"
              onClick={handleClick}
              className="hero__cta d-flex align-items-center justify-content-center gap-3 mt-5 px-4 py-3 bg-black text-white border border-white rounded-pill w-100 w-md-auto"
            >
              <span className="text-center">
                {heroBtnPre}{" "}
                <span className="hero__highlight">{heroBtnHighlight}</span>{" "}
                {heroBtnPost}
              </span>
              <i className="bi bi-search fs-5" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeroSection;
