// src/features/careers/SegmentedYN.jsx
import React from "react";

export default function SegmentedYN({ name, value, onChange, yes, no }) {
  return (
    <div
      className="segmented"
      role="radiogroup"
      aria-labelledby={`${name}-label`}
    >
      <label className={`seg ${value === "yes" ? "is-active" : ""}`}>
        <input
          type="radio"
          name={name}
          value="yes"
          checked={value === "yes"}
          onChange={onChange}
          aria-label={yes}
        />
        <span>{yes}</span>
      </label>
      <label className={`seg ${value === "no" ? "is-active" : ""}`}>
        <input
          type="radio"
          name={name}
          value="no"
          checked={value === "no"}
          onChange={onChange}
          aria-label={no}
        />
        <span>{no}</span>
      </label>
    </div>
  );
}
