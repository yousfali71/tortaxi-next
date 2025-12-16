import React from "react";

export default function ArrowBtn({ side = "left", aria = "", onClick }) {
  const isLeft = side === "left";
  return (
    <button
      type="button"
      className={`carousel-arrow carousel-arrow--${isLeft ? "left" : "right"}`}
      aria-label={aria}
      onClick={onClick}
    >
      <i className={`bi ${isLeft ? "bi-chevron-left" : "bi-chevron-right"}`} />
    </button>
  );
}
