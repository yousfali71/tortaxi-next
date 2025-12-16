"use client";
import React from "react";
import "./OurServices.css";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";

const OurServices = () => {
  const { language } = useLanguage();

  return (
    <section id="service" className="our-services py-5" data-aos="fade-up">
      <div className="container text-center">
        <p className="text-uppercase text-secondary small fw-semibold mb-1">
          <i className="bi bi-list"></i> {texts[language].ourService}
        </p>
        <h2 className="fw-bold fs-2" data-aos="zoom-in">
          {texts[language].bestTaxi}
        </h2>
        <h5 className="text-muted mb-4" data-aos="zoom-in" data-aos-delay="100">
          {texts[language].forYourTown}
        </h5>
        <p
          className="text-muted mb-5 w-75 mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {texts[language].torTaxiDesc}
        </p>

        <div className="row g-4">
          {/* Card 1 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
            <div className="card service-card h-100 shadow-sm">
              <img
                src="/assets/service1.jpg"
                className="card-img-top"
                alt={texts[language].rapidTitle}
              />
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  {texts[language].rapidTitle}
                </h5>
                <p className="card-text text-muted small">
                  {texts[language].rapidDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
            <div className="card service-card h-100 shadow-sm">
              <img
                src="/assets/service2.jpeg"
                className="card-img-top"
                alt={texts[language].onlineTitle}
              />
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  {texts[language].onlineTitle}
                </h5>
                <p className="card-text text-muted small">
                  {texts[language].onlineDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
            <div className="card service-card h-100 shadow-sm">
              <img
                src="/assets/service3.jpg"
                className="card-img-top"
                alt={texts[language].airportTitle}
              />
              <div className="card-body">
                <h5 className="card-title fw-semibold">
                  {texts[language].airportTitle}
                </h5>
                <p className="card-text text-muted small">
                  {texts[language].airportDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServices;
