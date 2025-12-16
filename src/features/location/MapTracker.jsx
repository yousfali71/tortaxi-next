import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { toast } from "react-toastify";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const START = [11.9746, 57.7089]; // Göteborg fallback [lng, lat]

export default function MapTracker() {
  const mapRef = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const accuracyCircleId = useRef(`acc-${Math.random().toString(36).slice(2)}`);
  const watchId = useRef(null);

  const [following, setFollowing] = useState(true);
  const [lastPos, setLastPos] = useState(null);

  useEffect(() => {
    map.current = new mapboxgl.Map({
      container: mapRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: START,
      zoom: 12,
      cooperativeGestures: true,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      "bottom-right"
    );

    map.current.on("load", () => {
      map.current.addSource(accuracyCircleId.current, {
        type: "geojson",
        data: emptyCircle(),
      });
      map.current.addLayer({
        id: `${accuracyCircleId.current}-fill`,
        type: "fill",
        source: accuracyCircleId.current,
        paint: { "fill-color": "#0ea5e9", "fill-opacity": 0.12 },
      });
      map.current.addLayer({
        id: `${accuracyCircleId.current}-line`,
        type: "line",
        source: accuracyCircleId.current,
        paint: {
          "line-color": "#0ea5e9",
          "line-width": 2,
          "line-opacity": 0.5,
        },
      });
    });

    if (!("geolocation" in navigator)) {
      toast.error("Geolocation is not supported on this device.");
      return;
    }

    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const { longitude: lng, latitude: lat, accuracy } = pos.coords;
        setLastPos({ lng, lat, accuracy });

        if (!marker.current) {
          const el = document.createElement("div");
          el.className = "loc-user-dot";
          marker.current = new mapboxgl.Marker({
            element: el,
            anchor: "center",
          })
            .setLngLat([lng, lat])
            .addTo(map.current);
        } else {
          marker.current.setLngLat([lng, lat]);
        }

        if (map.current?.getSource(accuracyCircleId.current)) {
          map.current
            .getSource(accuracyCircleId.current)
            .setData(circleGeoJSON([lng, lat], Math.max(accuracy, 10), 64));
        }

        if (following)
          map.current?.easeTo({ center: [lng, lat], duration: 600 });
      },
      (err) => {
        if (err.code === 1) toast.warn("Location permission was denied.");
        else toast.error("Unable to retrieve your location.");
      },
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
    );

    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
      if (map.current) map.current.remove();
    };
  }, []);

  const recenter = () =>
    lastPos &&
    map.current?.easeTo({ center: [lastPos.lng, lastPos.lat], duration: 500 });

  const copyCoords = async () => {
    if (!lastPos) return;
    const text = `${lastPos.lat.toFixed(6)}, ${lastPos.lng.toFixed(6)}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Coordinates copied!");
    } catch {
      toast.info(text);
    }
  };

  const shareLocation = async () => {
    if (!lastPos) return;
    const url = `https://www.google.com/maps?q=${lastPos.lat},${lastPos.lng}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "My live location", url });
      } catch {}
    } else {
      await copyCoords();
      toast.info("Share not supported; coordinates copied instead.");
    }
  };

  const accuracyLabel = () => {
    if (!lastPos) return "—";
    const a = lastPos.accuracy || 0;
    if (a <= 10) return "High";
    if (a <= 30) return "Medium";
    return "Low";
  };

  return (
    <div className="loc-card-white">
      <div className="loc-toolbar-white">
        <div className="loc-status">
          <span className={`dot ${accuracyLabel().toLowerCase()}`} /> GPS:{" "}
          {accuracyLabel()}
        </div>
        <div className="loc-actions">
          <button className="chip" onClick={() => setFollowing((v) => !v)}>
            {following ? "Following: ON" : "Following: OFF"}
          </button>
          <button className="chip" onClick={recenter}>
            Recenter
          </button>
          <button className="chip" onClick={copyCoords}>
            Copy Coords
          </button>
          <button className="chip" onClick={shareLocation}>
            Share
          </button>
        </div>
      </div>
      <div ref={mapRef} className="loc-map" />
      <div className="loc-foot-note">
        {lastPos ? (
          <>
            Lat <b>{lastPos.lat.toFixed(5)}</b> · Lng{" "}
            <b>{lastPos.lng.toFixed(5)}</b> · ±{Math.round(lastPos.accuracy)} m
          </>
        ) : (
          "Waiting for location…"
        )}
      </div>
    </div>
  );
}

/* utils */
function emptyCircle() {
  return { type: "FeatureCollection", features: [] };
}
function circleGeoJSON([lng, lat], radius, points = 64) {
  const coords = [];
  for (let i = 0; i <= points; i++) {
    const ang = (i / points) * 2 * Math.PI;
    const dx = (radius / 111320) * Math.cos(ang);
    const dy = (radius / 110540) * Math.sin(ang);
    coords.push([lng + dx / Math.cos((lat * Math.PI) / 180), lat + dy]);
  }
  return {
    type: "Feature",
    geometry: { type: "Polygon", coordinates: [coords] },
    properties: {},
  };
}
