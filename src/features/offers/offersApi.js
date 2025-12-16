// src/features/offers/offersApi.js
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://tortaxi.se";

export const http = axios.create({
  baseURL: API_BASE.replace(/\/$/, ""),
  headers: { Accept: "application/json" },
});

const getToken = () =>
  localStorage.getItem("auth_token") ||
  localStorage.getItem("token") ||
  localStorage.getItem("access_token") ||
  sessionStorage.getItem("auth_token") ||
  null;

// --- image resolver ---
export const resolveImg = (img) => {
  if (!img) return null;
  if (/^https?:\/\//i.test(img)) return img;
  const base = API_BASE.replace(/\/$/, "");
  const path = String(img).startsWith("/") ? img : `/${img}`;
  return `${base}${path}`;
};

// --- normalize offers payload ---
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

// --- list offers API ---
export const listOffers = async () => {
  const { data } = await http.get("/api/offer");
  return normalizeOffers(data);
};

/** Ensure HH:mm:ss format */
const ensureHms = (t) => {
  if (!t) return t;
  if (/^\d{2}:\d{2}:\d{2}$/.test(t)) return t;
  if (/^\d{2}:\d{2}$/.test(t)) return `${t}:00`;
  return t;
};

/**
 * Book an offer with auth token.
 * Server expects application/x-www-form-urlencoded with:
 * offer_id, car, address, date, time(HH:mm:ss), bags_big, bags_small
 * TODO: Coordinate with backend to accept bags_big and bags_small fields
 */
export const bookOffer = async ({
  offer_id,
  car,
  address,
  date,
  time,
  luggage, // Keep for backward compatibility
  bags_big,
  bags_small,
}) => {
  const token = getToken();
  if (!token) {
    const err = new Error("Missing token");
    err.code = "NO_TOKEN";
    throw err;
  }

  const form = new URLSearchParams();
  form.append("offer_id", String(offer_id));
  if (car) form.append("car", String(car));
  if (address) form.append("address", String(address));
  if (date) form.append("date", String(date));
  if (time) form.append("time", ensureHms(String(time)));

  // TODO: Backend should support bags_big and bags_small
  // For now, send both old and new formats
  if (bags_big !== undefined) form.append("bags_big", String(bags_big || 0));
  if (bags_small !== undefined)
    form.append("bags_small", String(bags_small || 0));

  // Fallback for backward compatibility
  if (
    luggage !== undefined &&
    bags_big === undefined &&
    bags_small === undefined
  ) {
    form.append("have_bag", luggage ? "1" : "0");
  }

  try {
    const { data } = await http.post("/api/offer/book", form, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (e) {
    const status = e?.response?.status;
    const respData = e?.response?.data;
    console.error("[OfferBooking][HTTP ERROR]", {
      status,
      respData,
      message: e?.message,
    });
    throw e;
  }
};
