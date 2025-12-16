// SearchAutocomplete.jsx
import React, { useState, useEffect, useRef } from "react";

const SearchAutocomplete = ({
  value,
  onChange,
  onSelect,
  placeholder = "Search location...",
}) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [typingValue, setTypingValue] = useState("");
  const timeoutRef = useRef(null);
  const wrapperRef = useRef(null);

  const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (typingValue.length < 3) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    timeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            typingValue
          )}.json?access_token=${MAPBOX_TOKEN}&autocomplete=true&limit=5&language=en&country=SE`
        );
        const data = await res.json();

        const suggestions = data.features.map((item) => ({
          label: item.place_name,
          lat: item.center[1],
          lng: item.center[0],
        }));

        setResults(suggestions);
      } catch (err) {
        console.warn("Mapbox fetch failed:", err.message);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeoutRef.current);
  }, [typingValue]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInput = (e) => {
    const inputValue = e.target.value;
    onChange(inputValue);
    setTypingValue(inputValue.trim());
    if (!inputValue.trim()) {
      setResults([]);
      setLoading(false);
    }
  };

  return (
    <div className="position-relative" ref={wrapperRef}>
      <input
        type="text"
        value={value}
        onChange={handleInput}
        placeholder={placeholder}
        className="form-control pe-5"
        autoComplete="off"
      />

      {loading && (
        <div className="position-absolute top-0 end-0 mt-2 me-3 spinner-border text-secondary spinner-border-sm" />
      )}

      {results.length > 0 && (
        <ul
          className="list-group position-absolute z-3 w-100"
          style={{
            top: "100%",
            left: 0,
            maxHeight: "200px",
            overflowY: "auto",
          }}
        >
          {results.map((res, i) => (
            <li
              key={i}
              className="list-group-item list-group-item-action"
              onClick={() => {
                onChange(res.label);
                onSelect({ lat: res.lat, lng: res.lng, label: res.label });
                setResults([]);
              }}
              style={{ cursor: "pointer" }}
            >
              {res.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchAutocomplete;
