export const getDistanceInKm = (coord1, coord2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(coord2.lat - coord1.lat);
  const dLon = toRad(coord2.lng - coord1.lng);
  const lat1 = toRad(coord1.lat);
  const lat2 = toRad(coord2.lat);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const reverseGeocode = async (lat, lng) => {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${token}&language=en`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.features[0]?.place_name || "Unknown location";
  } catch (err) {
    console.warn("Mapbox reverse geocode failed:", err.message);
    return "Unknown location";
  }
};

export const shortenAddress = (fullAddress) => {
  if (!fullAddress) return "";

  const parts = fullAddress.split(",").map((part) => part.trim());

  return parts.slice(0, 2).join(", ");
};
