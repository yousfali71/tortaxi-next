"use client";
import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";
import "./Footer.css";

const Footer = () => {
  const { language } = useLanguage();

  return (
    <footer className="footer text-white pt-0">
      <div className="strip-bar"></div>

      <div className="container py-5">
        <div className="row gy-4 text-start" data-aos="fade-up">
          {/* Logo & Description */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h4 className="fw-bold">
              <span className="text-warning">TT</span> TOR TAXI <br />
              <span className="small fw-semibold">GÖTEBORG</span>
            </h4>
            <p className="small text-white-50">{texts[language].footerDesc}</p>
            <div className="d-flex gap-2 mt-3">
              {/* Active Facebook */}
              <a
                href="https://www.facebook.com/people/TorTaxise/61578563727740/?rdid=k3EEZLZeS0DOiekn&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1F4Mmf4qc2%2F"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              {/* Locked socials */}
              <a
                href="#"
                className="social-icon locked"
                aria-label="Twitter (coming soon)"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="#"
                className="social-icon locked"
                aria-label="LinkedIn (coming soon)"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="#"
                className="social-icon locked"
                aria-label="Instagram (coming soon)"
              >
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Pages */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h6 className="fw-bold mb-3">{texts[language].pages}</h6>
            <ul className="list-unstyled small">
              <li>
                <a href="#about">{texts[language].about}</a>
              </li>
              <li>
                <a href="#contact">{texts[language].contact}</a>
              </li>
              <li>
                <a href="#location">{texts[language].track}</a>
              </li>
              <li>
                <a href="#career">{texts[language].career}</a>
              </li>
            </ul>
          </div>

          {/* Back Links */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <h6 className="fw-bold mb-3">{texts[language].backLinks}</h6>
            <ul className="list-unstyled small">
              <li>
                <a href="#brand">{texts[language].brand}</a>
              </li>
              <li>
                <a href="#social">{texts[language].socialLinks}</a>
              </li>
              <li>
                <a href="#registration">{texts[language].registration}</a>
              </li>
              <li>
                <a href="#orders">{texts[language].orders}</a>
              </li>
            </ul>
          </div>

          {/* Work Hours */}
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <h6 className="fw-bold mb-3">{texts[language].hours}</h6>
            <p className="small mb-1">
              <i className="bi bi-clock me-2 text-warning"></i> 24/7
            </p>
            <p className="small mb-1">
              <i className="bi bi-telephone me-2 text-warning"></i>{" "}
              <a
                href="tel:+46702229837"
                className="text-white text-decoration-none"
              >
                +46 70 222 98 37
              </a>
            </p>
            <p className="small text-white-50">{texts[language].supportText}</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr className="border-secondary mt-5" />
        <div className="d-flex flex-column flex-md-row justify-content-between small text-white-50 text-center text-md-start">
          <p className="mb-1 mb-md-0">© 2025 TorTaxi</p>
          <p className="mb-0">
            {texts[language].terms} | {texts[language].privacy}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
