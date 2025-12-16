"use client";
import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";
import "./AboutUs.css";

const AboutUs = () => {
  const { language } = useLanguage();

  return (
    <section
      id="about"
      className="about-us-section py-5 bg-white"
      data-aos="fade-up"
    >
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          {/* Text Section */}
          <div className="col-md-6 text-center text-md-start">
            <h2 className="fw-bold mb-3">{texts[language].aboutTitle}</h2>
            <p className="text-muted mb-4">{texts[language].aboutDesc}</p>

            <ul className="list-unstyled text-start text-muted small">
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-warning me-2"></i>
                {texts[language].aboutPoint1}
              </li>
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-warning me-2"></i>
                {texts[language].aboutPoint2}
              </li>
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-warning me-2"></i>
                {texts[language].aboutPoint3}
              </li>
            </ul>
          </div>

          {/* Image Section */}
          <div className="col-md-6 mb-4 mb-md-0 text-center">
            <img
              src="/assets/carRemoved.png"
              alt="About Tor Taxi"
              className="img-fluid"
              style={{ maxHeight: "400px", objectFit: "contain" }}
              data-aos="zoom-in"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
