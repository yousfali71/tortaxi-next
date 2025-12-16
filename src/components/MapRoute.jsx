// MapRoute.jsx
import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "./MapRoute.css"; // optional for styling

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

const MapRoute = ({ pickupCoords, dropoffCoords }) => {
  const mapRef = useRef(null);
  const mapContainer = useRef(null);

  useEffect(() => {
    if (!pickupCoords || !dropoffCoords) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [pickupCoords.lng, pickupCoords.lat],
      zoom: 12,
    });

    mapRef.current = map;

    map.on("load", async () => {
      // 1. Request route from Mapbox Directions API
      const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${pickupCoords.lng},${pickupCoords.lat};${dropoffCoords.lng},${dropoffCoords.lat}?geometries=geojson&access_token=${mapboxgl.accessToken}`;
      const res = await fetch(url);
      const data = await res.json();
      const route = data.routes[0].geometry;

      // 2. Add route line to the map
      map.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: route,
        },
      });

      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#ffc107",
          "line-width": 6,
          "line-opacity": 0.8,
        },
      });

      // 3. Add markers
      new mapboxgl.Marker({ color: "green" })
        .setLngLat([pickupCoords.lng, pickupCoords.lat])
        .addTo(map);

      new mapboxgl.Marker({ color: "red" })
        .setLngLat([dropoffCoords.lng, dropoffCoords.lat])
        .addTo(map);

      // 4. Fit map bounds to route
      const bounds = new mapboxgl.LngLatBounds();
      bounds.extend([pickupCoords.lng, pickupCoords.lat]);
      bounds.extend([dropoffCoords.lng, dropoffCoords.lat]);
      map.fitBounds(bounds, { padding: 60 });
    });

    return () => map.remove();
  }, [pickupCoords, dropoffCoords]);

  return <div ref={mapContainer} className="map-route-container" />;
};

export default MapRoute;
