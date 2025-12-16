import React from "react";
import TripCard from "./TripCard";

export default function TripList({
  trips,
  selected,
  onSelect,
  openId,
  setOpenId,
  MapOverlay,
  isMobile,
  colors = { yellow: "#ffc107", green: "#19c37d" },
}) {
  return (
    <ul className="trip-list">
      {trips.map((trip) => (
        <li key={trip.id}>
          <TripCard
            trip={trip}
            selected={selected?.id === trip.id}
            onSelect={() => onSelect(trip, isMobile)}
            colors={colors}
          />
          {/* Mobile collapsible map under each card */}
          <div className={`mobile-map ${openId === trip.id ? "open" : ""}`}>
            <div className="mapcard">
              <div className="mapcard-accent" aria-hidden />
              <MapOverlay trip={trip} />
              <div id={`map-mobile-${trip.id}`} className="mapbox-surface" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
