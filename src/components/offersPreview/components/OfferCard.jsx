"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import RouteSwap from "./RouteSwap";
import priceBySlug from "../../../features/offers/data/priceTable";

export default function OfferCard({ o, t }) {
  const [swap, setSwap] = useState(false);

  const [leftInit, rightInit] = useMemo(() => {
    const parts = (o.title || "").split("⇄");
    return [(parts[0] || "").trim(), (parts[1] || "").trim()];
  }, [o.title]);

  const left = swap ? rightInit : leftInit;
  const right = swap ? leftInit : rightInit;

  const citySlug = o.citySlug || (o.id && o.id.split("-")[0]) || null;
  const priceObj = citySlug ? priceBySlug[citySlug] : null;
  const startFrom =
    priceObj &&
    typeof priceObj.small === "number" &&
    typeof priceObj.big === "number"
      ? Math.min(priceObj.small, priceObj.big)
      : null;

  const baseTripUrl = o.href || (o.id ? `/offers/${o.id}` : "/offers");
  const dir = swap ? "from" : "to";
  const bookTo = `${baseTripUrl}${
    baseTripUrl.includes("?") ? "&" : "?"
  }dir=${dir}`;

  return (
    <article
      className="offer-card"
      role="listitem"
      itemScope
      itemType="https://schema.org/Offer"
    >
      <div className="p-3 d-flex flex-column h-100">
        <div className="d-flex align-items-center gap-2 mb-2">
          <h3 className="h6 fw-semibold m-0 offer-title">
            {left} <RouteSwap onSwap={() => setSwap((s) => !s)} /> {right}
          </h3>
        </div>

        {startFrom != null && (
          <div className="text-warning fw-bold small" itemProp="price">
            {t.startsFrom} {startFrom} kr
          </div>
        )}

        {o.range && <div className="muted-line xsmall mt-1">{o.range}</div>}
        {o.note && <div className="muted-line xsmall mt-1">{o.note}</div>}

        {/* NEW: Pay-later sentence (prefers per-offer, falls back to t) */}
        {(o.payLater || t.payLater) && (
          <div className="text-white small mt-2">
            {o.payLater || t.payLater}
          </div>
        )}

        <div className="mt-auto d-flex gap-2 pt-3">
          <Link
            href={"/offers"}
            className="btn btn-warning btn-sm text-black fw-semibold"
          >
            {t.details}
          </Link>
        </div>

        <meta itemProp="priceCurrency" content="SEK" />
        {startFrom != null && (
          <meta itemProp="lowPrice" content={String(startFrom)} />
        )}
        <link itemProp="url" href={baseTripUrl} />
      </div>
    </article>
  );
}
