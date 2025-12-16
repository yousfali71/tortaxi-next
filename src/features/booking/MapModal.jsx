import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";
import "./MapboxModal.css";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

const MapModal = ({ onSelect, onClose, initialCoords }) => {
  const { language } = useLanguage();
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [markerCoords, setMarkerCoords] = useState(null);

  useEffect(() => {
    const start = initialCoords
      ? [initialCoords.lng, initialCoords.lat]
      : [11.9746, 57.7089]; // Gothenburg

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: start,
      zoom: 13,
    });

    mapRef.current = map;

    if (initialCoords) {
      addMarker(start);
    }

    map.on("click", (e) => {
      const coords = [e.lngLat.lng, e.lngLat.lat];
      addMarker(coords);
      map.flyTo({ center: coords });
    });

    // Expose marker setter globally for autocomplete
    window.setMapboxMarker = (lng, lat) => {
      addMarker([lng, lat]);
      map.flyTo({ center: [lng, lat], zoom: 13 });
    };

    return () => {
      map.remove();
      window.setMapboxMarker = null;
    };
  }, [initialCoords]);

  const addMarker = ([lng, lat]) => {
    setMarkerCoords({ lng, lat });

    if (markerRef.current) {
      markerRef.current.remove();
    }

    const marker = new mapboxgl.Marker()
      .setLngLat([lng, lat])
      .addTo(mapRef.current);
    markerRef.current = marker;
  };

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("mapbox-modal-backdrop")) onClose();
  };

  return (
    <div className="mapbox-modal-backdrop" onClick={handleBackdropClick}>
      <div className="mapbox-modal-container">
        <h5 className="mb-2">{texts[language].selectLocation}</h5>

        <div ref={mapContainer} className="mapbox-map" />

        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-secondary" onClick={onClose}>
            {texts[language].cancel}
          </button>
          <button
            className="btn btn-warning text-white"
            onClick={() => onSelect(markerCoords)}
            disabled={!markerCoords}
          >
            {texts[language].useThisLocation}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapModal;
