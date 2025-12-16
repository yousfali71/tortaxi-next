"use client";
import React from "react";
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import texts from "../lang/texts";
import "./SignLayout.css";
import { useLanguage } from "../hooks/useLanguage";

const SignLayout = ({ children }) => {
  const { language, changeLanguage } = useLanguage();
  const t = texts[language] || texts["EN"];

  const toggleLanguage = () => {
    changeLanguage(language === "EN" ? "SV" : "EN");
  };

  return (
    <div
      className="container-fluid vh-100 p-0"
      style={{ overflowY: "auto", overflowX: "hidden" }}
    >
      {/* Top Navigation Bar - Desktop & Mobile */}
      <div
        className="position-fixed top-0 start-0 w-100 d-flex justify-content-end align-items-center gap-3 px-4 py-3"
        style={{ zIndex: 1000 }}
      >
        <button
          onClick={toggleLanguage}
          className="text-white d-flex align-items-center justify-content-center"
          style={{
            width: "40px",
            height: "40px",
            background: "rgba(255, 193, 7, 0.2)",
            backdropFilter: "blur(10px)",
            borderRadius: "50%",
            border: "1px solid rgba(255, 193, 7, 0.3)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 193, 7, 0.4)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 193, 7, 0.2)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {language}
        </button>
        <Link
          href="/"
          className="text-white d-flex align-items-center justify-content-center"
          style={{
            width: "40px",
            height: "40px",
            background: "rgba(255, 193, 7, 0.2)",
            backdropFilter: "blur(10px)",
            borderRadius: "50%",
            border: "1px solid rgba(255, 193, 7, 0.3)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 193, 7, 0.4)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 193, 7, 0.2)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <FaHome size={18} />
        </Link>
      </div>

      <div className="row h-100 m-0">
        {/* Left Panel - Desktop Only */}
        <div
          className="col-md-6 d-none d-md-flex flex-column justify-content-between text-white p-4 position-relative"
          style={{
            backgroundImage: `url(/assets/gothenburg.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1 }}
          ></div>

          <div
            className="position-relative d-flex flex-column justify-content-between h-100"
            style={{ zIndex: 2 }}
          >
            <div className="text-center mt-4">
              <h2 className="greetingH">{t.welcome}</h2>
              <p className="greetingP">{t.slogan}</p>
            </div>

            <div className="text-center d-flex justify-content-center align-items-center">
              <img
                src="/assets/mobile-logo.svg"
                alt="Tor Taxi Logo"
                className="img-fluid"
                style={{
                  maxWidth: "150px",
                  margin: "0 auto",
                  display: "block",
                }}
              />
            </div>

            {/* Desktop Footer */}
            <div className="text-center px-3 pb-2">
              <small className="text-white-50">{t?.copyright}</small>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div
          className="col-12 col-md-6 d-flex flex-column justify-content-center align-items-center position-relative p-3 mobile-bg"
          style={{ minHeight: "100vh" }}
        >
          {/* Mobile overlay */}
          <div
            className="d-md-none position-absolute w-100 h-100"
            style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1 }}
          ></div>

          {/* Mobile Header - Logo and Greeting */}
          <div
            className="d-md-none text-center mb-4 position-relative"
            style={{ zIndex: 2 }}
          >
            <img
              src="/assets/mobile-logo.svg"
              alt="Tor Taxi Logo"
              className="img-fluid mb-3"
              style={{
                maxWidth: "120px",
                filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3))",
                margin: "0 auto",
                display: "block",
              }}
            />
            <h2
              className="text-white fw-bold"
              style={{
                fontSize: "1.5rem",
                textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
              }}
            >
              {t.welcome}
            </h2>
            <p
              className="text-white-50"
              style={{
                fontSize: "0.95rem",
                textShadow: "0 2px 6px rgba(0, 0, 0, 0.4)",
              }}
            >
              {t.slogan}
            </p>
          </div>

          {/* Form card */}
          <div
            className="form-card w-100 p-4 rounded shadow bg-white position-relative"
            style={{ maxWidth: "400px", zIndex: 2 }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignLayout;
