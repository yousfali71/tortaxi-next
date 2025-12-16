import React from "react";
import { formatKr } from "../utils/format";

export default function SizeSelector({ t, size, setSize, prices }) {
  const currentPrice = prices?.[size];
  return (
    <div className="d-flex align-items-center gap-2 mb-2">
      <span className="small text-muted">{t.carSize}</span>
      <div className="btn-group" role="group" aria-label={t.carSize}>
        <button
          type="button"
          className={`btn btn-outline-dark btn-sm ${
            size === "small" ? "active" : ""
          }`}
          onClick={() => setSize("small")}
        >
          {t.small}
        </button>
        <button
          type="button"
          className={`btn btn-outline-dark btn-sm ${
            size === "big" ? "active" : ""
          }`}
          onClick={() => setSize("big")}
        >
          {t.big}
        </button>
      </div>
      <strong className="ms-auto">
        {currentPrice ? formatKr(currentPrice) : "-"}
      </strong>
    </div>
  );
}
