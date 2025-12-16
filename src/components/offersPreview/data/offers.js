// src/components/OffersPreview/data/offers.js
export const buildOffers = (t, language) => [
  {
    id: "goteborg-landvetter",
    href: "/offers/goteborg-landvetter",
    city: language === "SV" ? "Göteborg" : "Gothenburg",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV"
        ? "Göteborg ⇄ Landvetter"
        : "Gothenburg ⇄ Landvetter Airport",
    prices: { toAirport: 790, fromAirport: 820 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=goteborg-landvetter",
  },
  {
    id: "lerum-landvetter",
    href: "/offers/lerum-landvetter",
    city: "Lerum",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title: language === "SV" ? "Lerum ⇄ Landvetter" : "Lerum ⇄ Landvetter",
    prices: { toAirport: 740, fromAirport: 760 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=lerum-landvetter",
  },
  {
    id: "trollhattan-landvetter",
    href: "/offers/trollhattan-landvetter",
    city: language === "SV" ? "Trollhättan" : "Trollhättan",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV"
        ? "Trollhättan ⇄ Landvetter"
        : "Trollhättan ⇄ Landvetter",
    prices: { toAirport: 1350, fromAirport: 1320 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=trollhattan-landvetter",
  },
  {
    id: "uddevalla-landvetter",
    href: "/offers/uddevalla-landvetter",
    city: "Uddevalla",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV" ? "Uddevalla ⇄ Landvetter" : "Uddevalla ⇄ Landvetter",
    prices: { toAirport: 1490, fromAirport: 1490 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=uddevalla-landvetter",
  },
  {
    id: "alingsas-landvetter",
    href: "/offers/alingsas-landvetter",
    city: language === "SV" ? "Alingsås" : "Alingsås",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV" ? "Alingsås ⇄ Landvetter" : "Alingsås ⇄ Landvetter",
    prices: { toAirport: 990, fromAirport: 960 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=alingsas-landvetter",
  },
  {
    id: "kungsbacka-landvetter",
    href: "/offers/kungsbacka-landvetter",
    city: "Kungsbacka",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV" ? "Kungsbacka ⇄ Landvetter" : "Kungsbacka ⇄ Landvetter",
    prices: { toAirport: 890, fromAirport: 910 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=kungsbacka-landvetter",
  },
  {
    id: "boras-landvetter",
    href: "/offers/boras-landvetter",
    city: language === "SV" ? "Borås" : "Borås",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title: language === "SV" ? "Borås ⇄ Landvetter" : "Borås ⇄ Landvetter",
    prices: { toAirport: 790, fromAirport: 800 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=boras-landvetter",
  },
  {
    id: "vanersborg-landvetter",
    href: "/offers/vanersborg-landvetter",
    city: language === "SV" ? "Vänersborg" : "Vänersborg",
    airport: language === "SV" ? "Landvetter" : "Landvetter Airport",
    title:
      language === "SV" ? "Vänersborg ⇄ Landvetter" : "Vänersborg ⇄ Landvetter",
    prices: { toAirport: 1490, fromAirport: 1450 },
    currency: "kr",
    note: t.note,
    payLater: t.payLater, // <— added
    bookHref: "/offers?prefill=vanersborg-landvetter",
  },
];
