import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { toast } from "react-toastify";
// import { reverseGeocode } from "../booking/helpers"; // optional

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

// Rough polygon around Gothenburg for coverage badge
const GOT_POLY = [
  [11.72, 57.86],
  [12.3, 57.86],
  [12.3, 57.56],
  [11.72, 57.56],
  [11.72, 57.86],
];

const START = [11.9746, 57.7089]; // Göteborg center [lng, lat]

// English fallback (used if parent doesn't pass t)
const EN = {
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
  getPosFailed: "Couldn’t get your position.",
  linkCopied: "Link copied!",
};

export default function SmartLocator({
  onConfirm,
  ctaLabel = "Use as Pickup",
  t: TT,
}) {
  const t = TT || EN;

  const wrapRef = useRef(null);
  const mapRef = useRef(null);
  const map = useRef(null);
  const userMarker = useRef(null);
  const accuracyId = useRef(`acc-${Math.random().toString(36).slice(2)}`);

  const uiTimer = useRef(null);
  const [uiHidden, setUiHidden] = useState(false);

  const [center, setCenter] = useState({ lng: START[0], lat: START[1] });
  const [accuracy, setAccuracy] = useState(null);
  const [following, setFollowing] = useState(true);
  const [inside, setInside] = useState(true);
  const [address, setAddress] = useState("");

  useEffect(() => {
    // Ensure the map container is EMPTY before init (prevents Mapbox warning)
    const el = mapRef.current;
    while (el && el.firstChild) el.removeChild(el.firstChild);

    map.current = new mapboxgl.Map({
      container: el,
      style: "mapbox://styles/mapbox/dark-v11",
      center: START,
      zoom: 13,
      cooperativeGestures: true,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      "bottom-right"
    );

    map.current.on("load", () => {
      map.current.addSource(accuracyId.current, {
        type: "geojson",
        data: emptyCircle(),
      });
      map.current.addLayer({
        id: `${accuracyId.current}-fill`,
        type: "fill",
        source: accuracyId.current,
        paint: { "fill-color": "#00d4ff", "fill-opacity": 0.1 },
      });
      map.current.addLayer({
        id: `${accuracyId.current}-line`,
        type: "line",
        source: accuracyId.current,
        paint: {
          "line-color": "#00d4ff",
          "line-width": 2,
          "line-opacity": 0.5,
        },
      });
    });

    // Update center; mobile UI auto-hide while interacting
    map.current.on("movestart", () => {
      setUiHidden(true);
      if (uiTimer.current) clearTimeout(uiTimer.current);
    });
    map.current.on("move", () => {
      const c = map.current.getCenter();
      setCenter({ lng: c.lng, lat: c.lat });
    });
    map.current.on("moveend", () => {
      const c = map.current.getCenter();
      setInside(pointInPoly([c.lng, c.lat], GOT_POLY));
      // Optional reverse geocode
      // reverseGeocode(c.lat, c.lng).then(a => setAddress(a)).catch(() => setAddress(""));
      // reveal UI after a short pause
      uiTimer.current = setTimeout(() => setUiHidden(false), 900);
    });

    let geoWatchId = null;

    if (navigator.geolocation) {
      geoWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, accuracy: acc } = pos.coords;
          setAccuracy(acc);

          if (!userMarker.current) {
            const el = document.createElement("div");
            el.className = "locN-user-dot";
            userMarker.current = new mapboxgl.Marker({
              element: el,
              anchor: "center",
            })
              .setLngLat([longitude, latitude])
              .addTo(map.current);
          } else {
            userMarker.current.setLngLat([longitude, latitude]);
          }

          if (map.current?.getSource(accuracyId.current)) {
            map.current
              .getSource(accuracyId.current)
              .setData(circle([longitude, latitude], Math.max(acc, 10), 64));
          }

          if (following)
            map.current?.easeTo({
              center: [longitude, latitude],
              duration: 600,
            });
        },
        () => {},
        { enableHighAccuracy: true, maximumAge: 1500, timeout: 8000 }
      );
    }

    return () => {
      if (geoWatchId) navigator.geolocation.clearWatch(geoWatchId);
      if (uiTimer.current) clearTimeout(uiTimer.current);
      map.current?.remove();
    };
  }, [following]); // keep your behavior; we clear children pre-init to avoid the warning

  const useMyLocation = () => {
    if (!navigator.geolocation) return toast.error(t.geoUnsupported);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;
        map.current?.easeTo({
          center: [longitude, latitude],
          zoom: 16,
          duration: 600,
        });
        setFollowing(true);
      },
      () => toast.warn(t.getPosFailed)
    );
  };

  const recenter = () =>
    map.current?.easeTo({ center: [center.lng, center.lat], duration: 500 });

  const share = async () => {
    const url = `https://www.google.com/maps?q=${center.lat},${center.lng}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Pickup location", url });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast.success(t.linkCopied);
      } catch {
        toast.info(url);
      }
    }
  };

  const confirmPickup = () => {
    const payload = {
      pickup_lat: center.lat,
      pickup_lng: center.lng,
      pickup_address: address || "Selected on map",
      source: "location_page",
      inside_coverage: inside,
      accuracy_m: accuracy != null ? Math.round(accuracy) : null,
    };
    onConfirm?.(payload);
  };

  return (
    <div className="locN-wrap" id="loc-map" ref={wrapRef}>
      {/* Desktop glass panel (hidden on mobile via CSS) */}
      <div className="locN-panel">
        <div className="panel-row">
          <button className="btn-yellow" onClick={useMyLocation}>
            <i className="bi bi-crosshair2 me-1" /> {t.useMyLocation}
          </button>
          <button className="btn-ghost" onClick={() => setFollowing((v) => !v)}>
            {following ? t.followingOn : t.followingOff}
          </button>
        </div>

        <div className="panel-row">
          <button className="btn-ghost" onClick={recenter}>
            <i className="bi bi-compass me-1" /> {t.recenterPin}
          </button>
          <button className="btn-ghost" onClick={share}>
            <i className="bi bi-share me-1" /> {t.share}
          </button>
        </div>

        <div className="panel-meta">
          <span className={`badge ${inside ? "ok" : "warn"}`}>
            {inside ? t.insideArea : t.outsideArea}
          </span>
          <span className="dot" />{" "}
          {accuracy != null ? `±${Math.round(accuracy)} m` : "—"}
        </div>

        <div className="panel-address">
          <div className="addr-label">{t.mapCenter}</div>
          <div className="addr-value">
            {address || `${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`}
          </div>
        </div>

        <button className="btn-cta" onClick={confirmPickup}>
          {ctaLabel}
        </button>

        <div className="panel-privacy">{t.privacy}</div>
      </div>

      {/* map viewport (must be empty!) */}
      <div ref={mapRef} className="locN-map" />

      {/* center crosshair pin (sibling, not a child of the map container) */}
      <div className="locN-pin" aria-hidden="true">
        <div className="pin-stem" />
        <div className="pin-head" />
        <div className="pin-ring" />
      </div>

      {/* radar glow */}
      <div className="locN-radar" aria-hidden="true" />

      {/* --------- MOBILE CONTROLS --------- */}
      <div
        className={`locN-fabs ${uiHidden ? "hide" : ""}`}
        aria-hidden="false"
      >
        <button
          className="fab-btn fab-primary"
          onClick={useMyLocation}
          aria-label={t.useMyLocation}
        >
          <i className="bi bi-crosshair2" />
        </button>
        <button
          className="fab-btn"
          onClick={recenter}
          aria-label={t.recenterPin}
        >
          <i className="bi bi-compass" />
        </button>
        <button className="fab-btn" onClick={share} aria-label={t.share}>
          <i className="bi bi-share" />
        </button>
      </div>

      <button
        className={`locN-stickyCTA ${uiHidden ? "hide" : ""}`}
        onClick={confirmPickup}
        aria-label={ctaLabel}
      >
        {ctaLabel}
      </button>
    </div>
  );
}

/* ---- helpers ---- */
function emptyCircle() {
  return { type: "FeatureCollection", features: [] };
}
function circle([lng, lat], radius, points = 64) {
  const coords = [];
  for (let i = 0; i <= points; i++) {
    const a = (i / points) * 2 * Math.PI;
    const dx = (radius / 111320) * Math.cos(a);
    const dy = (radius / 110540) * Math.sin(a);
    coords.push([lng + dx / Math.cos((lat * Math.PI) / 180), lat + dy]);
  }
  return {
    type: "Feature",
    geometry: { type: "Polygon", coordinates: [coords] },
    properties: {},
  };
}
function pointInPoly([x, y], poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0],
      yi = poly[i][1],
      xj = poly[j][0],
      yj = poly[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}
