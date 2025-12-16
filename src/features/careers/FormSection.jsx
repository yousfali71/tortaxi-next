// src/features/careers/FormSection.jsx
import React from "react";

export default function FormSection({ index, title, children }) {
  const badge = String(index).padStart(2, "0");
  return (
    <div className="form-section">
      <div className="section-head">
        <span className="badge">{badge}</span>
        <h3 className="section-title">{title}</h3>
      </div>
      {children}
    </div>
  );
}
