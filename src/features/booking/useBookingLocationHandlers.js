import { useState } from "react";
import { reverseGeocode } from "./helpers";

export const useBookingLocationHandlers = (
  setValue,
  initialPickupCoords = null,
  initialDropoffCoords = null
) => {
  const [pickupCoords, setPickupCoords] = useState(initialPickupCoords);
  const [dropoffCoords, setDropoffCoords] = useState(initialDropoffCoords);
  const [loadingType, setLoadingType] = useState(null);
  const [mapType, setMapType] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const handleUseLocation = async (type) => {
    setLoadingType(type);

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your device.");
      setLoadingType(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const address = await reverseGeocode(latitude, longitude);
          setValue(type, address);

          const coords = { lat: latitude, lng: longitude };
          if (type === "pickup") {
            setPickupCoords(coords);
          } else {
            setDropoffCoords(coords);
          }
        } catch (err) {
          console.warn("Reverse geocoding failed:", err.message);
        } finally {
          setLoadingType(null);
        }
      },
      (error) => {
        setLoadingType(null);
        if (error.code === 1) {
          console.log("Permission denied. Please enable location.");
        } else if (error.code === 2) {
          console.log("Location unavailable.");
        } else if (error.code === 3) {
          console.log("Location request timed out.");
        } else {
          console.log("Could not get your location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const openMap = (type) => {
    setMapType(type);
    setShowMap(true);
  };

  const handleMapSelect = async (coords) => {
    const address = await reverseGeocode(coords.lat, coords.lng);
    setValue(mapType, address);
    if (mapType === "pickup") setPickupCoords(coords);
    else setDropoffCoords(coords);
    setShowMap(false);
  };

  const handleAutoSelect = (type, coords) => {
    setValue(type, coords.label);
    // Extract only lat/lng, excluding label
    const coordsOnly = { lat: coords.lat, lng: coords.lng };
    if (type === "pickup") setPickupCoords(coordsOnly);
    else setDropoffCoords(coordsOnly);
  };

  return {
    pickupCoords,
    dropoffCoords,
    loadingType,
    showMap,
    mapType,

    setShowMap,
    handleUseLocation,
    openMap,
    handleMapSelect,
    handleAutoSelect,
  };
};
