// src/features/careers/PhoneSEInput.jsx
import React from "react";

/**
 * Format Swedish numbers as the user types:
 * - Always display with +46 prefix
 * - Strip any leading 0 or 46 from the digits and regroup
 * - Mobile-like grouping: 2-3-2-2 (e.g., 70 123 45 67)
 * - Works fine for partial typing and pastes (we cap to 9 digits after +46)
 */
function formatSEPhone(raw) {
  if (!raw) return ""; // keep empty when nothing typed (placeholder shows)
  // keep only digits and plus (for pasted values)
  let digits = String(raw).replace(/\D/g, "");

  // Drop leading 46 (country code) if user pasted it
  if (digits.startsWith("46")) digits = digits.slice(2);
  // Drop leading 0 (national prefix)
  if (digits.startsWith("0")) digits = digits.slice(1);

  // Cap Swedish significant number to 9 digits (common mobile length after +46)
  const nat = digits.slice(0, 9);

  // Group: 2 3 2 2  -> "70 123 45 67"
  const g1 = nat.slice(0, 2);
  const g2 = nat.slice(2, 5);
  const g3 = nat.slice(5, 7);
  const g4 = nat.slice(7, 9);

  // Build with available groups only
  const parts = [g1, g2, g3, g4].filter(Boolean);
  const body = parts.join(" ");

  // If no digits yet, keep empty so placeholder shows
  return body ? `+46 ${body}` : "";
}

/**
 * Props:
 *  - value: string (controlled)
 *  - onChange: (formattedString) => void
 *  - onBlur: () => void
 *  - placeholder: string (default "+46 70 123 45 67")
 *  - help: optional small help text
 *  - invalid: boolean (adds red outline)
 */
export default function PhoneSEInput({
  value,
  onChange,
  onBlur,
  placeholder = "+46 70 123 45 67",
  help,
  invalid,
}) {
  const handleChange = (e) => {
    const formatted = formatSEPhone(e.target.value);
    onChange?.(formatted);
  };

  return (
    <div className="phone-se">
      <input
        className={`input ${invalid ? "input--invalid" : ""}`}
        type="tel"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        inputMode="tel"
        placeholder={placeholder}
        aria-label="Swedish phone number"
        autoComplete="tel"
      />
      {help && <small className="help-text">{help}</small>}
    </div>
  );
}
