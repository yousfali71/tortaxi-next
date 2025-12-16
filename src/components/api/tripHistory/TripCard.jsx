import React, { memo } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const DEFAULT_COLORS = { yellow: "#ffc107", green: "#19c37d" };

function VehicleIcon({ type }) {
  return type === "big" ? (
    <i className="bi bi-truck-front-fill text-primary fs-3" title="Van" />
  ) : (
    <i className="bi bi-car-front-fill text-success fs-3" title="Car" />
  );
}

function formatKr(n) {
  if (n == null) return null;
  try {
    return (
      new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(n) +
      " kr"
    );
  } catch {
    return `${n} kr`;
  }
}

function TripCard({ trip, selected, onSelect, colors = DEFAULT_COLORS }) {
  const date = trip?.startedAt ? new Date(trip.startedAt) : null;
  const hasDate = date && !Number.isNaN(date.getTime());
  const dateLabel = hasDate
    ? date.toLocaleDateString(undefined, {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "—";
  const timeLabel = hasDate
    ? date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
    : "";

  const km =
    typeof trip?.distanceKm === "number" ? trip.distanceKm.toFixed(1) : "0.0";
  const mins = typeof trip?.durationMin === "number" ? trip.durationMin : "—";
  const cost = formatKr(trip?.cost);

  const fromLabel = trip?.from?.label ?? "From";
  const toLabel = trip?.to?.label ?? "To";

  const isAirport = trip?.type === "airport";
  const airportBadge = isAirport ? "Flygplats" : null;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`trip-card ${selected ? "is-selected" : ""}`}
      aria-pressed={!!selected}
      aria-label={`Trip from ${fromLabel} to ${toLabel}`}
    >
      <div className="trip-icon">
        <VehicleIcon type={trip?.vehicle} />
      </div>

      <div className="trip-body">
        <div className="trip-row meta">
          <div className="date">
            <strong>{dateLabel}</strong>{" "}
            {timeLabel && <span>— {timeLabel}</span>}
            {airportBadge && (
              <span
                style={{
                  marginLeft: "8px",
                  padding: "2px 8px",
                  backgroundColor: "#ffc107",
                  color: "#000",
                  borderRadius: "4px",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                }}
              >
                ✈️ {airportBadge}
              </span>
            )}
          </div>
          <div className="metrics">
            {cost && (
              <>
                <span>{cost}</span>
                <span>•</span>
              </>
            )}
            <span>{km} km</span>
            <span>•</span>
            <span>{mins} min</span>
          </div>
        </div>

        <div className="trip-row line">
          <span className="dot from" style={{ borderColor: colors.yellow }} />
          <span className="rule" />
          <span className="dot to" style={{ borderColor: colors.green }} />
        </div>

        <div className="trip-row labels">
          <span className="from">{fromLabel}</span>
          <span className="to">{toLabel}</span>
        </div>
      </div>
    </button>
  );
}

export default memo(TripCard);
