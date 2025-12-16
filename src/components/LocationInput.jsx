import React from "react";
import { useLanguage } from "../hooks/useLanguage";
import { useController } from "react-hook-form";
import SearchAutocomplete from "../features/maps/SearchAutocomplete";

const LocationInput = ({
  labelKey,
  name,
  control,
  errors,
  onAutoSelect,
  rules, // <-- accept rules
}) => {
  const { language } = useLanguage();

  const {
    field: { value, onChange },
  } = useController({ name, control, rules });

  return (
    <div className="mb-3 position-relative">
      <label className="form-label">{labelKey}</label>
      <div className="position-relative">
        <SearchAutocomplete
          value={value || ""}
          onChange={onChange}
          onSelect={(coords) => {
            onChange(coords.label);
            if (onAutoSelect) onAutoSelect(name, coords);
            if (
              window.setMapboxMarker &&
              coords?.lng != null &&
              coords?.lat != null
            ) {
              window.setMapboxMarker(coords.lng, coords.lat);
            }
          }}
        />
      </div>
      {errors?.[name] && (
        <div className="text-danger small">{errors[name].message}</div>
      )}
    </div>
  );
};

export default LocationInput;
