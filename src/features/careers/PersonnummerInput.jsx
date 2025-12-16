// src/features/careers/PersonnummerInput.jsx
import React from "react";

/**
 * Simple Swedish personal number input.
 * Accepts: YYMMDD-XXXX or YYYYMMDD-XXXX (hyphen optional).
 * We only sanitize characters here (digits and single '-') and cap length.
 * No auto-splitting, no check-digit logic.
 */
export default function PersonnummerInput({
  value,
  onChange,
  onBlur,
  help,
  invalid,
  placeholder = "YYYYMMDD-XXXX ",
}) {
  const handleChange = (e) => {
    let v = e.target.value;

    // keep only digits and hyphen
    v = v.replace(/[^\d-]/g, "");
    // collapse multiple hyphens to one
    v = v.replace(/-+/g, "-");
    // cap to a reasonable max (YYYYMMDD-XXXX -> 13 chars)
    v = v.slice(0, 13);

    onChange?.(v);
  };

  return (
    <div className={`pnr ${invalid ? "pnr--invalid" : ""}`}>
      <input
        className={`input ${invalid ? "input--invalid" : ""}`}
        type="text"
        inputMode="numeric"
        value={value || ""}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={13}
        aria-label="Swedish personal number"
        autoComplete="off"
      />
      {help && <small className="help-text">{help}</small>}
    </div>
  );
}
