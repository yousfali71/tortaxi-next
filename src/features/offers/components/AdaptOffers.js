// src/features/offers/offersApi.js
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://tortaxi.se";

export const http = axios.create({
  baseURL: API_BASE.replace(/\/$/, ""),
  headers: { Accept: "application/json" },
});

// ----- token helper (adjust the key if your app uses a different one)
const getToken = () =>
  localStorage.getItem("auth_token") ||
  localStorage.getItem("token") ||
  sessionStorage.getItem("auth_token") ||
  null;

// ----- make image URLs absolute
export const resolveImg = (img) => {
  if (!img) return null;
  if (/^https?:\/\//i.test(img)) return img;
  const base = API_BASE.replace(/\/$/, "");
  const path = String(img).startsWith("/") ? img : `/${img}`;
  return `${base}${path}`;
};

// ----- normalize /api/offer payload into UI items
const normalizeRows = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.result)) return payload.result;
  return [];
};

export const normalizeOffers = (payload) => {
  const rows = normalizeRows(payload);
  return rows.map((r) => ({
    id: r.id,
    from: r.from,
    to: r.to,
    title: r.offer_title || `${r.from} ⇄ ${r.to}`,
    img: resolveImg(r.img) || "/assets/cities/placeholder.png",
    priceSmall: r.price_for_samall_car ?? r.price_for_small_car ?? null,
    priceBig: r.price_for_big_car ?? null,
    distanceKm: r.distance_km ?? null,
    etaMin: r.duration_min ?? null,
  }));
};

export const listOffers = async () => {
  const { data } = await http.get("/api/offer");
  return normalizeOffers(data);
};

// ----- POST /api/offer/book  (Bearer + x-www-form-urlencoded)
export const bookOffer = async ({ offer_id, car }) => {
  const token = getToken();
  if (!token) {
    const err = new Error("Missing token");
    err.code = "NO_TOKEN";
    throw err;
  }
  const form = new URLSearchParams();
  form.append("offer_id", String(offer_id));
  form.append("car", car); // 'small' | 'big'

  const { data } = await http.post("/api/offer/book", form, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
