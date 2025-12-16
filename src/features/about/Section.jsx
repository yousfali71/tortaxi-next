import React from "react";

export default function Section({
  id,
  variant = "light", // "light" | "dark" | "gold"
  children,
  className = "",
}) {
  return (
    <section id={id} className={`tt-section tt-${variant} ${className}`}>
      <div className="tt-container">{children}</div>
    </section>
  );
}
