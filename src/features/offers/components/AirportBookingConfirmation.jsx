import React from "react";
import { useLanguage } from "../../../hooks/useLanguage";
import texts from "../../../lang/texts";
import "./AirportBookingConfirmation.css";

export default function AirportBookingConfirmation({ onClose }) {
  const { language } = useLanguage();
  const t = texts[language];

  // Company contact information
  const COMPANY_PHONE = "+46 10 337 31 17";
  const COMPANY_EMAIL = "info@tortaxi.se";

  return (
    <div className="airport-confirm-overlay" onClick={onClose}>
      <div
        className="airport-confirm-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon */}
        <div className="airport-confirm-icon">
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="40" cy="40" r="38" fill="#4caf50" opacity="0.2" />
            <circle cx="40" cy="40" r="32" fill="#4caf50" />
            <path
              d="M25 40L35 50L55 30"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Title */}
        <h2 className="airport-confirm-title">
          {t.airportBookingConfirmTitle}
        </h2>

        {/* Subtitle */}
        <p className="airport-confirm-subtitle">
          {t.airportBookingConfirmSubtitle}
        </p>

        {/* Email Notice */}
        <div className="airport-confirm-email-notice">
          <i className="bi bi-envelope-check-fill"></i>
          <span>
            {t.airportBookingEmailNotice ||
              (language === "sv"
                ? "Ett bekräftelsemail har skickats till din registrerade e-postadress."
                : "A confirmation email has been sent to your registered email address.")}
          </span>
        </div>

        {/* Contact Information */}
        <div className="airport-confirm-contact">
          <h3 className="airport-confirm-contact-title">
            {t.airportBookingContactTitle}
          </h3>

          <div className="airport-confirm-contact-item">
            <i className="bi bi-telephone-fill"></i>
            <a href={`tel:${COMPANY_PHONE.replace(/\s/g, "")}`}>
              {COMPANY_PHONE}
            </a>
          </div>

          <div className="airport-confirm-contact-item">
            <i className="bi bi-envelope-fill"></i>
            <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
          </div>
        </div>

        {/* Close Button */}
        <button className="airport-confirm-close-btn" onClick={onClose}>
          {t.closeBtn || (language === "sv" ? "Stäng" : "Close")}
        </button>
      </div>
    </div>
  );
}
