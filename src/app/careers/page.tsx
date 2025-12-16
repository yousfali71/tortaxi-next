"use client";
// src/pages/Careers.jsx
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import texts from "@/lang/texts";
import CareersHero from "@/features/careers/CreersHero";
import CareersForm from "@/features/careers/CareersForm";
import "@/styles/careers.css";

export default function Careers() {
  const { language } = useLanguage();
  const t = texts?.[language as keyof typeof texts] || texts.EN;
  const isSV = language === "SV";

  useEffect(() => {
    document.title = t.careersPageTitle || "Tor Taxi – Careers";
    const meta =
      document.querySelector('meta[name="description"]') ||
      Object.assign(document.createElement("meta"), { name: "description" });
    (meta as HTMLMetaElement).content = t.careersMetaDesc || "";
    if (!meta.parentNode) document.head.appendChild(meta);
    document.documentElement.setAttribute("lang", isSV ? "sv" : "en");
  }, [t, isSV]);

  // Resolve API endpoint (env or fallback)
  const base = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/+$/, "");
  const envEndpoint = process.env.NEXT_PUBLIC_API_ENDPOINT; // optional direct endpoint
  const API_ENDPOINT =
    envEndpoint ||
    (base ? `${base}/api/applictions` : "https://tortaxi.se/api/applictions");

  return (
    <>
      <Navbar />
      <CareersHero title={t.careersHeroH1} sub={t.careersHeroP} />
      <main className="container career-wrap">
        <CareersForm debug endpoint={API_ENDPOINT} />
      </main>
      <Footer />
    </>
  );
}
