// src/components/Navbar/MobileTTLogo.jsx
import React from "react";

/** Inline SVG TT: left white, right yellow, pointed bottoms. */
export default function MobileTTLogo({ size = 88, className = "" }) {
  // size controls both width/height; viewBox keeps it crisp
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="Tor Taxi"
      role="img"
      className={className}
    >
      {/* Top bar split in two halves */}
      <rect x="5" y="12" width="45" height="18" fill="#ffffff" />
      <rect x="50" y="12" width="45" height="18" fill="#ffc107" />

      {/* Left T stem with bottom cut */}
      <path d="M25,30 L35,30 L35,80 L30,86 L25,80 Z" fill="#ffffff" />
      {/* Right T stem with bottom cut */}
      <path d="M65,30 L75,30 L75,80 L70,86 L65,80 Z" fill="#ffc107" />
    </svg>
  );
}
