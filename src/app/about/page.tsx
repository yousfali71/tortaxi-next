"use client";
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AboutHero from "@/features/about/AboutHero";
import DigitalPresence from "@/features/about/DigitalPresence";
import BusinessDevelopment from "@/features/about/BusinessDevelopment";
import ExpansionPlan from "@/features/about/ExpansionPlan";
import SpecialTransport from "@/features/about/SpecialTransport";
import Drivers from "@/features/about/Drivers";
import AppDev from "@/features/about/AppDev";
import Vision from "@/features/about/Vision";

import "@/styles/about-structure.css";
import "@/styles/about-premium.css";

export default function About() {
  useEffect(() => {
    document.title = "About Tor Taxi"; // exact, clean page name for SEO
  }, []);

  return (
    <>
      <Navbar />

      {/* 1. Hero (dark photo header) */}
      <AboutHero />

      {/* 3. Digital närvaro – tortaxi.se (light) */}
      <DigitalPresence id="digital" />

      {/* 4. Verksamhetsutveckling (dark + chart) */}
      <BusinessDevelopment id="growth" />

      {/* 5. Expansionsplaner och framtidsvision (light + map) */}
      <ExpansionPlan id="expansion" />

      {/* 6. Säker transport (two cards/images + bullets) */}
      <SpecialTransport id="special" />

      {/* 7. Förarna (image left + bullet right) */}
      <Drivers id="drivers" />

      {/* 8. Apputveckling (phones mockup right) */}
      <AppDev id="app" />

      {/* 9. Vår vision (gold→black gradient) */}
      <Vision id="vision" />

      <Footer />
    </>
  );
}
