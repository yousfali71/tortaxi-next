"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import SmartLocator from "@/features/location/SmartLocator";
import "@/styles/location-dark.css";

export default function LocationPage() {
  const { language } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    document.title =
      language === "SV"
        ? "Välj upphämtningsplats | Tor Taxi"
        : "Choose Pickup Location | Tor Taxi";
  }, [language]);

  // Translations (flat, page-local)
  const EN = {
    heroA: "Choose your pickup ",
    heroHL: "location",
    heroB: " now",
    sub: "Ride comfortably with Tor Taxi in Gothenburg.",
    meeting: "Common Meeting Points",
    navigate: "Navigate",
    ctaPickup: "Use as Pickup",

    // SmartLocator:
    useMyLocation: "Use My Location",
    followingOn: "Following: ON",
    followingOff: "Following: OFF",
    recenterPin: "Recenter Pin",
    share: "Share",
    insideArea: "Inside service area",
    outsideArea: "Outside service area",
    mapCenter: "Map center",
    privacy:
      "We use your location only to set pickup. Nothing is stored until you book.",
    geoUnsupported: "Geolocation unsupported on this device.",
    getPosFailed: "Couldn't get your position.",
    linkCopied: "Link copied!",
  };

  const SV = {
    heroA: "Välj din upphämtnings ",
    heroHL: "plats",
    heroB: " nu",
    sub: "Åk bekvämt med Tor Taxi i Göteborg.",
    meeting: "Mötesplatser",
    navigate: "Navigera",
    ctaPickup: "Använd som upphämtning",

    // SmartLocator:
    useMyLocation: "Använd min plats",
    followingOn: "Följning: PÅ",
    followingOff: "Följning: AV",
    recenterPin: "Centrera pin",
    share: "Dela",
    insideArea: "Inom verksamhetsområde",
    outsideArea: "Utanför verksamhetsområde",
    mapCenter: "Kartans centrum",
    privacy:
      "Vi använder din plats endast för att välja upphämtning. Inget sparas förrän du bokar.",
    geoUnsupported: "Platstjänster stöds inte på den här enheten.",
    getPosFailed: "Kunde inte hämta din position.",
    linkCopied: "Länk kopierad!",
  };

  const t = language === "SV" ? SV : EN;

  const handleConfirm = (payload: any) => {
    localStorage.setItem("tt_pickup", JSON.stringify(payload));
    router.push("/");
  };

  return (
    <>
      <Navbar />

      <main className="locN-container">
        {/* HERO — flat, typographic */}
        <header className="locN-hero locH-plain" data-aos="fade">
          <h1 className="locH-title">
            {t.heroA}
            <span className="hl-word">{t.heroHL}</span>
            {t.heroB}
          </h1>
          <p className="locH-sub">{t.sub}</p>
        </header>

        {/* MAP + CONTROLS (dark, center-pin) */}
        <section className="locN-shell" data-aos="fade-up" data-aos-delay="50">
          <SmartLocator
            onConfirm={handleConfirm}
            ctaLabel={t.ctaPickup}
            t={t}
          />
        </section>

        {/* MEETING POINTS */}
        <section className="locN-meet" data-aos="fade-up" data-aos-delay="120">
          <h2>{t.meeting}</h2>

          <div className="locN-meet-row">
            <article className="meet-card">
              <div className="meet-icon">
                <i className="bi bi-airplane" />
              </div>
              <div className="meet-copy">
                <h3>Göteborg Landvetter</h3>
                <p>
                  {language === "SV"
                    ? "Terminal entré · Skylt 'Tor Taxi'"
                    : "Terminal entrance · 'Tor Taxi' sign"}
                </p>
              </div>
              <a
                className="meet-link"
                href="https://maps.google.com/?q=57.666,12.294"
                target="_blank"
                rel="noreferrer"
              >
                {t.navigate}
              </a>
            </article>

            <article className="meet-card">
              <div className="meet-icon">
                <i className="bi bi-train-front" />
              </div>
              <div className="meet-copy">
                <h3>Centralstationen</h3>
                <p>
                  {language === "SV"
                    ? "Huvudentré · Taxi-fil"
                    : "Main gate · Taxi lane"}
                </p>
              </div>
              <a
                className="meet-link"
                href="https://maps.google.com/?q=57.7089,11.9746"
                target="_blank"
                rel="noreferrer"
              >
                {t.navigate}
              </a>
            </article>

            <article className="meet-card">
              <div className="meet-icon">
                <i className="bi bi-hospital" />
              </div>
              <div className="meet-copy">
                <h3>Sahlgrenska</h3>
                <p>
                  {language === "SV"
                    ? "Akuten · Följ skylt Taxi"
                    : "ER entrance · Follow Taxi signs"}
                </p>
              </div>
              <a
                className="meet-link"
                href="https://maps.google.com/?q=57.681,11.957"
                target="_blank"
                rel="noreferrer"
              >
                {t.navigate}
              </a>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
