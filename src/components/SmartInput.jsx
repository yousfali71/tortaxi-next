// src/components/SmartInput.jsx
import React from "react";

/**
 * SmartInput — tiny, reusable field.
 *
 * Props:
 *  - label, name, value, onChange(v), onBlur()
 *  - error, help, required
 *  - as: "input" | "select"  (default "input")
 *  - type: "text" | "email" | "tel" | "date" | "number"
 *  - options: [{ value, label }]  (for selects)
 *  - variant: "pnr" | "phone" | undefined  -> enables simple sanitizers/defaults
 *  - placeholder, inputMode, autoComplete, min, max, maxLength, disabled, className
 */
export default function SmartInput({
  as = "input",
  type = "text",
  variant,
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  help,
  required = false,
  options = [],
  placeholder,
  inputMode,
  autoComplete,
  min,
  max,
  maxLength,
  disabled,
  className = "",
}) {
  // ---- defaults by variant (for initial render) ----
  let derivedPlaceholder = placeholder;
  let derivedInputMode = inputMode;
  let derivedMaxLength = maxLength;

  if (variant === "pnr") {
    if (!derivedPlaceholder)
      derivedPlaceholder = "YYYYMMDD-XXXX or YYMMDD-XXXX";
    if (!derivedInputMode) derivedInputMode = "numeric";
    if (!derivedMaxLength) derivedMaxLength = 13;
  } else if (variant === "phone") {
    if (!derivedPlaceholder) derivedPlaceholder = "+46 70 123 45 67";
    if (!derivedInputMode) derivedInputMode = "tel";
  }

  // ---- sanitizers kept simple & forgiving ----
  const sanitize = (raw) => {
    let v = String(raw ?? "");
    if (variant === "pnr") {
      v = v
        .replace(/[^\d-]/g, "")
        .replace(/-+/g, "-")
        .slice(0, derivedMaxLength || 13);
    } else if (variant === "phone") {
      const hadPlus = v.trim().startsWith("+");
      v = v.replace(/[^\d+\s-]/g, "");
      v = v.replace(/\+/g, "");
      v = (hadPlus ? "+" : "") + v;
    }
    return v;
  };

  const handleChange = (e) => {
    const next = as === "select" ? e.target.value : sanitize(e.target.value);
    onChange?.(next);
  };

  const invalid = !!error;

  return (
    <label className={`field ${className}`}>
      {label && (
        <span className="field-label">
          {label} {required ? "*" : ""}
        </span>
      )}

      {as === "select" ? (
        <select
          className={`input ${invalid ? "input--invalid" : ""}`}
          name={name}
          value={value ?? ""}
          onChange={handleChange}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
        >
          {options.map((opt) => (
            <option key={opt.value ?? ""} value={opt.value ?? ""}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          className={`input ${invalid ? "input--invalid" : ""}`}
          name={name}
          type={type}
          value={value ?? ""}
          onChange={handleChange}
          onBlur={onBlur}
          placeholder={derivedPlaceholder}
          inputMode={derivedInputMode}
          autoComplete={autoComplete}
          min={min}
          max={max}
          maxLength={derivedMaxLength}
          disabled={disabled}
          required={required}
        />
      )}

      {help && <small className="help-text">{help}</small>}
      {invalid && <span className="err-text">{error}</span>}
    </label>
  );
}
