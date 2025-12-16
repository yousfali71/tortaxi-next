import React from "react";

export default function TripFilters({ active, onChange, labels }) {
  return (
    <div className="history-filters" role="tablist" aria-label="Vehicle filter">
      <button
        className={active === "all" ? "active" : ""}
        onClick={() => onChange("all")}
      >
        {labels.all}
      </button>
      <button
        className={active === "small" ? "active" : ""}
        onClick={() => onChange("small")}
      >
        {labels.small}
      </button>
      <button
        className={active === "big" ? "active" : ""}
        onClick={() => onChange("big")}
      >
        {labels.big}
      </button>
    </div>
  );
}
