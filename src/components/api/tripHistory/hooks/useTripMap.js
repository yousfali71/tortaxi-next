import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";

const ROUTE_ID = "trip-route";
const FROM_ID = "trip-from";
const TO_ID = "trip-to";

const fc = (features = []) => ({ type: "FeatureCollection", features });
const pt = (coords) => ({
  type: "Feature",
  geometry: { type: "Point", coordinates: coords },
  properties: {},
});
const ls = (coords) => ({
  type: "Feature",
  geometry: { type: "LineString", coordinates: coords },
  properties: {},
});

export default function useTripMap({ containerRef, selectedTrip, isMobile }) {
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isMobile || mapRef.current || !containerRef.current) return;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: selectedTrip ? selectedTrip.from.coords : [11.9746, 57.7089],
      zoom: 11,
    });

    map.on("load", () => {
      ensureSources(map);
      setReady(true);
      if (selectedTrip) drawTrip(map, selectedTrip);
    });

    mapRef.current = map;
    return () => map.remove();
  }, [isMobile]);

  useEffect(() => {
    if (isMobile || !ready || !selectedTrip || !mapRef.current) return;
    drawTrip(mapRef.current, selectedTrip);
  }, [selectedTrip, ready, isMobile]);

  return { map: mapRef };
}

export function ensureSources(map) {
  if (!map || !map.getStyle()) return;

  const ensure = (id, layer) => {
    if (!map.getSource(id)) {
      map.addSource(id, { type: "geojson", data: fc() });
      map.addLayer(layer);
    }
  };

  ensure(ROUTE_ID, {
    id: ROUTE_ID,
    type: "line",
    source: ROUTE_ID,
    layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-width": 4, "line-color": "#1f66ff" },
  });

  ensure(FROM_ID, {
    id: FROM_ID,
    type: "circle",
    source: FROM_ID,
    paint: {
      "circle-radius": 6,
      "circle-stroke-width": 2,
      "circle-color": "#ffffff",
      "circle-stroke-color": "#ffc107",
    },
  });

  ensure(TO_ID, {
    id: TO_ID,
    type: "circle",
    source: TO_ID,
    paint: {
      "circle-radius": 6,
      "circle-stroke-width": 2,
      "circle-color": "#ffffff",
      "circle-stroke-color": "#19c37d",
    },
  });
}

export async function drawTrip(map, trip) {
  if (!map || !trip) return;
  ensureSources(map);

  const [from, to] = [trip.from.coords, trip.to.coords];
  const routeSrc = map.getSource(ROUTE_ID);
  const fromSrc = map.getSource(FROM_ID);
  const toSrc = map.getSource(TO_ID);
  if (!routeSrc || !fromSrc || !toSrc) return;

  fromSrc.setData(fc([pt(from)]));
  toSrc.setData(fc([pt(to)]));

  let routeGeo = null;
  try {
    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${from.join(
      ","
    )};${to.join(",")}?geometries=geojson&overview=full&access_token=${
      mapboxgl.accessToken
    }`;
    const res = await fetch(url);
    const json = await res.json();
    const coords = json?.routes?.[0]?.geometry?.coordinates;
    if (coords?.length) routeGeo = ls(coords);
  } catch {
    routeGeo = null;
  }
  if (!routeGeo) routeGeo = ls([from, to]);

  routeSrc.setData(fc([routeGeo]));

  const bounds = new mapboxgl.LngLatBounds();
  routeGeo.geometry.coordinates.forEach((c) => bounds.extend(c));
  map.fitBounds(bounds, { padding: 60, maxZoom: 14, duration: 500 });
}
