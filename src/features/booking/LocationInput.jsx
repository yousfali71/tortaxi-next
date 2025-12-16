import React from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { useController } from "react-hook-form";
import SearchAutocomplete from "../maps/SearchAutocomplete";

const LocationInput = ({
  labelKey,
  name,
  control,
  setValue,
  errors,
  loadingType,
  onGeolocate,
  onMapSelect,
  onAutoSelect,
}) => {
  const { language } = useLanguage();

  const {
    field: { value, onChange },
  } = useController({ name, control });

  const placeholder =
    name === "pickup"
      ? "📍 Enter pickup location or use GPS..."
      : "🎯 Enter destination address...";

  return (
    <div className="mb-3 position-relative">
      <label className="form-label">
        {name === "pickup" ? "📍" : "🎯"} {labelKey}
      </label>

      <div className="position-relative">
        <SearchAutocomplete
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder}
          onSelect={(coords) => {
            onChange(coords.label); // update visible input
            if (onAutoSelect) onAutoSelect(name, coords);

            // Add pin on map if MapModal is open
            if (window.setMapboxMarker) {
              window.setMapboxMarker(coords.lng, coords.lat);
            }
          }}
        />

        <i
          className={`bi ${
            loadingType === name ? "bi-hourglass-split" : "bi-crosshair"
          } position-absolute end-0 top-50 translate-middle-y me-4 text-warning`}
          style={{ cursor: loadingType === name ? "default" : "pointer" }}
          title="Use My Location"
          onClick={() => onGeolocate(name)}
        ></i>
        <i
          className="bi bi-map position-absolute end-0 top-50 translate-middle-y me-1 text-warning"
          style={{ cursor: "pointer" }}
          title="Select on Map"
          onClick={() => onMapSelect(name)}
        ></i>
      </div>

      {errors[name] && (
        <div className="text-danger">{errors[name].message}</div>
      )}
    </div>
  );
};

export default LocationInput;
