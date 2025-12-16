"use client";
// src/pages/Offers.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/hooks/useLanguage";

import OffersToolbar from "@/features/offers/components/OffersToolbar";
import OffersGrid from "@/features/offers/components/OffersGrid";

import { http, listOffers, normalizeOffers } from "@/features/offers/offersApi";
import "@/styles/offers.css";

export default function Offers() {
  const router = useRouter();
  const { language } = useLanguage();
  const isSV = language === "SV";

  const t = {
    h1: isSV ? "Flygplatserbjudanden" : "Airport Offers",
    blurb: isSV
      ? "Fast pris. Punktliga hämtningar. Betala till föraren."
      : "Fixed-price routes. On-time pickups. Pay the driver.",
    searchPlaceholder: isSV ? "Sök stad..." : "Search city...",
    sortBy: isSV ? "Sortera" : "Sort by",
    sortPopular: isSV ? "Mest populära" : "Most Popular",
    sortAZ: isSV ? "A → Ö (namn)" : "A → Z (name)",
    sortPriceLow: isSV ? "Pris: Lägst först" : "Price: Low to High",
    from: isSV ? "Från" : "From",
    to: isSV ? "Till" : "To",
    book: isSV ? "Boka" : "Book",
    details: isSV ? "Detaljer" : "Details",
    payOnBoard: isSV
      ? "Betala till föraren (ingen onlinebetalning)"
      : "Pay the driver (no online payment)",
    carSize: isSV ? "Biltyp" : "Car size",
    small: isSV ? "Liten (1–4)" : "Small (1–4)",
    big: isSV ? "Stor (4–6)" : "Big (4–6)",
    cancel: isSV ? "Stäng" : "Cancel",
    swapRoute: isSV ? "Byt riktning" : "Swap route",
  };

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");

  // Global modal state to ensure only one modal is open at a time
  const [activeModal, setActiveModal] = useState(null); // null or item.id

  // fetch offers
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const raw = await http.get("/api/offer");
        const normalized = normalizeOffers(raw.data);
        setItems(normalized);
        setErr("");
      } catch (e) {
        try {
          const normalized = await listOffers();
          setItems(normalized);
          setErr("");
        } catch {
          setErr("Failed to load offers.");
          setItems([]);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // filter + sort
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = !q
      ? items
      : items.filter((x) =>
          `${x.title || ""} ${x.from || ""} ${x.to || ""} ${x.id ?? ""}`
            .toLowerCase()
            .includes(q)
        );

    // Custom popularity order
    const popularityOrder = ["Göteborg", "Borås", "Uddevalla", "Trollhättan"];

    if (sort === "popular") {
      list = [...list].sort((a, b) => {
        const aCity = a.from || a.title || "";
        const bCity = b.from || b.title || "";

        const aIndex = popularityOrder.indexOf(aCity);
        const bIndex = popularityOrder.indexOf(bCity);

        // Both cities are in popularity order
        if (aIndex !== -1 && bIndex !== -1) {
          return aIndex - bIndex;
        }
        // Only a is in popularity order
        if (aIndex !== -1) return -1;
        // Only b is in popularity order
        if (bIndex !== -1) return 1;
        // Neither in popularity order, sort alphabetically
        return aCity.localeCompare(bCity);
      });
    } else if (sort === "name-asc") {
      list = [...list].sort((a, b) =>
        (a.title || a.from || "").localeCompare(b.title || b.from || "")
      );
    } else if (sort === "price-asc") {
      list = [...list].sort(
        (a, b) =>
          (a.priceSmall ?? Number.POSITIVE_INFINITY) -
          (b.priceSmall ?? Number.POSITIVE_INFINITY)
      );
    }
    return list;
  }, [items, query, sort]);

  const handleBook = (item: any) => {
    const id = item?.id ?? "";
    const dir = item?.dir || "to";
    router.push(`/offers/${id}?dir=${dir}`);
  };

  const handleOpenModal = (itemId: string) => {
    setActiveModal(itemId);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <>
      <Navbar />
      <section className="main-section">
        <header
          className="offersHeader"
          aria-labelledby="offers-title"
          role="banner"
        >
          <div className="container">
            <h1 id="offers-title" className="offersHeader__title">
              {t.h1}
            </h1>
            <p className="offersHeader__blurb">{t.blurb}</p>

            <OffersToolbar
              query={query}
              setQuery={setQuery}
              sort={sort}
              setSort={setSort}
              t={t}
            />
          </div>
        </header>

        <main
          className="main-section"
          itemScope
          itemType="https://schema.org/OfferCatalog"
        >
          <div className="container">
            {loading && (
              <div className="offers-skel">{isSV ? "Laddar…" : "Loading…"}</div>
            )}
            {!!err && !loading && <div className="offers-error">{err}</div>}
            {!loading && !err && (
              <OffersGrid
                items={filtered}
                t={t}
                onBook={handleBook}
                onOpenDetails={() => {}}
                activeModal={activeModal}
                onOpenModal={handleOpenModal}
                onCloseModal={handleCloseModal}
              />
            )}
          </div>
        </main>
      </section>
      <Footer />
    </>
  );
}
