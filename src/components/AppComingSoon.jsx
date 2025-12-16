import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";
import "./AppComingSoon.css";

const AppComingSoon = () => {
  const { language } = useLanguage();

  return (
    <section
      id="app"
      className="app-coming-soon py-5 bg-light"
      data-aos="fade-up"
    >
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          {/* Text & Form */}
          <div className="col-md-6 text-center text-md-start">
            <h2 className="fw-bold mb-3">{texts[language].appComingTitle}</h2>
            <p className="text-muted mb-4">{texts[language].appComingDesc}</p>

            <form className="d-flex flex-column flex-sm-row gap-2 mb-4">
              <input
                type="email"
                className="form-control"
                placeholder={texts[language].emailPlaceholder}
              />
              <button
                type="submit"
                className="btn btn-warning text-white fw-semibold"
              >
                {texts[language].notifyMe}
              </button>
            </form>

            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <img
                src="/assets/appstore-icon.svg"
                alt="App Store"
                height="120"
                style={{ cursor: "not-allowed", opacity: 0.7 }}
              />
              <img
                src="/assets/googleplay-icon.svg"
                alt="Google Play"
                height="120"
                style={{ cursor: "not-allowed", opacity: 0.7 }}
              />
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="col-md-6 mb-4 mb-md-0 text-center">
            <img
              src="/assets/mockup.png"
              alt="Tor Taxi App"
              className="img-fluid phone-img"
              data-aos="zoom-in"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppComingSoon;
