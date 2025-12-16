"use client";
import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";
import "./ContactUs.css";

const ContactUs = () => {
  const { language } = useLanguage();

  return (
    <div id="contact" className="container my-5" data-aos="fade-up">
      <div className="booking-card p-5 mx-auto">
        <h5 className="fw-bold mb-4 text-center" data-aos="zoom-in">
          {texts[language].contactTitle}
        </h5>
        <form>
          <div className="row g-3">
            <div className="col-md-6 position-relative" data-aos="fade-up">
              <input
                type="text"
                className="form-control contact-input pe-5"
                placeholder={texts[language].contactName}
              />
              <i className="bi bi-person icon-input"></i>
            </div>
            <div
              className="col-md-6 position-relative"
              data-aos="fade-up"
              data-aos-delay="50"
            >
              <input
                type="email"
                className="form-control contact-input pe-5"
                placeholder={texts[language].contactEmail}
              />
              <i className="bi bi-envelope icon-input"></i>
            </div>
            <div
              className="col-md-6 position-relative"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <input
                type="tel"
                className="form-control contact-input pe-5"
                placeholder={texts[language].contactPhone}
              />
              <i className="bi bi-telephone icon-input"></i>
            </div>
            <div
              className="col-md-6 position-relative"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <input
                type="text"
                className="form-control contact-input pe-5"
                placeholder={texts[language].contactSubject}
              />
              <i className="bi bi-chat-left-text icon-input"></i>
            </div>
            <div
              className="col-12 position-relative"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <textarea
                rows="5"
                className="form-control contact-input pe-5"
                placeholder={texts[language].contactMessage}
              ></textarea>
              <i className="bi bi-pencil-square icon-input top-textarea"></i>
            </div>
            <div
              className="col-12 text-end"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              <button
                type="submit"
                className="btn btn-warning text-white fw-semibold px-4"
              >
                {texts[language].submitBtn}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
