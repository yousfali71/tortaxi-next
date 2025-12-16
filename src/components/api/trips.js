import axiosAuth from "./axiosAuth";

// helpers (no Turf)
const toNum = (v, fb = 0) => {
  const n = typeof v === "string" ? parseFloat(v) : v;
  return Number.isFinite(n) ? n : fb;
};
const lngLat = (lng, lat) => {
  const L = toNum(lng, NaN),
    A = toNum(lat, NaN);
  return Number.isNaN(L) || Number.isNaN(A) ? null : [L, A];
};
const fromLatLngObj = (obj) =>
  obj && typeof obj === "object"
    ? lngLat(obj.longitude ?? obj.lng, obj.latitude ?? obj.lat)
    : null;

// Haversine distance in km
function haversineKm(a, b) {
  if (!a || !b) return 0;
  const [lon1, lat1] = a;
  const [lon2, lat2] = b;
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLon / 2);
  const aa = s1 * s1 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * s2 * s2;
  const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
  return R * c;
}

const AVG_CITY_KMH = 30;

const normalizeTrip = (item) => {
  const fromLabel =
    item.pickup_address ||
    item.from_address ||
    item.start_address ||
    item.fromName ||
    "From";

  const toLabel =
    item.dropoff_address ||
    item.to_address ||
    item.end_address ||
    item.toName ||
    "To";

  const from = fromLatLngObj(item.pickup_location) ||
    lngLat(
      item.from_lng ?? item.start_lng,
      item.from_lat ?? item.start_lat
    ) || [11.9746, 57.7089];

  const to = fromLatLngObj(item.dropoff_location) ||
    lngLat(item.to_lng ?? item.end_lng, item.to_lat ?? item.end_lat) || [
      11.9746, 57.7089,
    ];

  let distanceKm =
    toNum(item.distanceKm) ||
    toNum(item.distance_km) ||
    toNum(item.distance_m) / 1000 ||
    0;

  if (!distanceKm) distanceKm = haversineKm(from, to);
  distanceKm = Number.isFinite(distanceKm) ? +distanceKm.toFixed(2) : 0;

  let durationMin =
    toNum(item.durationMin) ||
    toNum(item.duration_min) ||
    toNum(item.duration_s) / 60 ||
    0;

  if (!durationMin && distanceKm) {
    durationMin = Math.round((distanceKm / AVG_CITY_KMH) * 60);
  } else {
    durationMin = Math.round(durationMin || 0);
  }

  const vehicle =
    item.vehicle === "big" || item.vehicle === "small"
      ? item.vehicle
      : item.seats && item.seats > 4
      ? "big"
      : "small";

  const cost = toNum(item.cost, null);

  // TODO: Backend should include 'type' field ('standard' | 'airport')
  // For now, detect airport bookings by checking if offer_id exists
  const bookingType = item.type || (item.offer_id ? "airport" : "standard");

  return {
    id: String(item.id ?? item.trip_id ?? crypto.randomUUID()),
    vehicle,
    type: bookingType,
    startedAt:
      item.booking_time ||
      item.startedAt ||
      item.started_at ||
      item.created_at ||
      null,
    distanceKm,
    durationMin,
    cost,
    from: { label: fromLabel, coords: from },
    to: { label: toLabel, coords: to },
    status: item.status || null,
    rate: item.rate || null,
    passengers: toNum(item.passengers, null),
    driverName: item.driver_name || null,
  };
};

// common wrappers
const asArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.trips)) return payload.trips;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.records)) return payload.records;
  if (Array.isArray(payload?.logs)) return payload.logs;
  if (Array.isArray(payload?.trackings)) return payload.trackings;
  if (Array.isArray(payload?.data?.data)) return payload.data.data;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  return [];
};

// GET /user-tracking/:id
export async function getUserTrackingTrips(userId) {
  const res = await axiosAuth.get(`/user-tracking/${userId}`);
  if (res.status >= 400) {
    return {
      ok: false,
      status: res.status,
      error: res.data || `HTTP ${res.status}`,
      data: [],
    };
  }
  const items = asArray(res.data);
  return { ok: true, status: res.status, data: items.map(normalizeTrip) };
}
