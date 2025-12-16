"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TripList from "@/components/api/tripHistory/TripList";
import TripFilters from "@/components/api/tripHistory/TripFilters";
import MapOverlay from "@/components/api/tripHistory/MapOverlay";
import useTrips from "@/components/api/tripHistory/hooks/useTrips";
import { useLanguage } from "@/hooks/useLanguage";
import texts from "@/lang/texts";
import "@/styles/history.css";

export default function TripsPage() {
  const { language } = useLanguage();
  const t = texts[language as keyof typeof texts] || texts["EN"];
  const {
    filtered,
    selected,
    openId,
    loading,
    error,
    filter,
    setFilter,
    onSelect,
    setOpenId,
  } = useTrips();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <Navbar />
      <main className="history-page">
        <div className="container">
          <header className="page-header">
            <h1>{language === "SV" ? "Resehistorik" : "Trip History"}</h1>
            <p>
              {language === "SV"
                ? "Visa dina tidigare bokningar"
                : "View your past bookings"}
            </p>
          </header>

          <TripFilters
            active={filter}
            onChange={setFilter}
            labels={{
              all: language === "SV" ? "Alla" : "All",
              small: language === "SV" ? "Liten" : "Small",
              big: language === "SV" ? "Stor" : "Big",
            }}
          />

          {loading && <div className="text-center py-5">Loading...</div>}
          {error && <div className="alert alert-danger">{error}</div>}
          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-5">
              <p>{language === "SV" ? "Inga resor ännu." : "No trips yet."}</p>
            </div>
          )}
          {!loading && !error && filtered.length > 0 && (
            <TripList
              trips={filtered}
              selected={selected}
              onSelect={onSelect}
              openId={openId}
              setOpenId={setOpenId}
              MapOverlay={MapOverlay}
              isMobile={isMobile}
            />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
