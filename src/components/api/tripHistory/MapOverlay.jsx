import React from "react";
import { CarFrontFill, TruckFrontFill } from "react-bootstrap-icons";

function VehiclePill({ type }) {
  return (
    <span className={`pill ${type === "big" ? "pill-van" : "pill-car"}`}>
      {type === "big" ? (
        <TruckFrontFill size={20} className="text-primary" title="Van" />
      ) : (
        <CarFrontFill size={20} className="text-success" title="Car" />
      )}
    </span>
  );
}

export default function MapOverlay({ trip }) {
  if (!trip) return null;
  return (
    <div className="mapcard-overlay">
      <div className="mapcard-header">
        <div className="dot from" />
        <div className="labels">
          <div className="from">{trip.from.label}</div>
          <div className="to">{trip.to.label}</div>
        </div>
        <div className="dot to" />
      </div>

      <div className="mapcard-pills">
        <span className="pill">{trip.distanceKm.toFixed(1)} km</span>
        <span className="pill">{trip.durationMin} min</span>
        <VehiclePill type={trip.vehicle} />
      </div>
    </div>
  );
}
