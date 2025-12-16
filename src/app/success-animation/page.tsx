"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import texts from "@/lang/texts";
import "@/styles/SuccessAnimation.css";

export default function SuccessAnimationPage() {
  const { language } = useLanguage();
  const t = texts[language] || texts["EN"];
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <Navbar />
      <main className="success-animation-page">
        <div className="success-container">
          <div className="success-checkmark">
            <div className="check-icon">
              <span className="icon-line line-tip"></span>
              <span className="icon-line line-long"></span>
              <div className="icon-circle"></div>
              <div className="icon-fix"></div>
            </div>
          </div>
          <h1 className="success-title">
            {t.title || "Your taxi is on the way!"}
          </h1>
          <p className="success-subtitle">
            {t.line1 || "We've received your booking"}
          </p>
          <p className="success-message">
            {t.line2 || "Sit back and relax — a driver will contact you soon."}
          </p>
          <div className="success-buttons">
            <button
              onClick={() => router.push("/trips")}
              className="btn btn-primary"
            >
              {t.viewTrips || "View My Trips"}
            </button>
            <button
              onClick={() => router.push("/")}
              className="btn btn-outline"
            >
              {t.goHome || "Go Home"}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
