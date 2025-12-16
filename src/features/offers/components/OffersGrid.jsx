// src/features/offers/components/OffersGrid.jsx
import React from "react";
import OfferCard from "./OfferCard";

export default function OffersGrid({
  items,
  t,
  onBook,
  onOpenDetails,
  activeModal,
  onOpenModal,
  onCloseModal,
}) {
  return (
    <div className="offersGrid">
      {items.map((o) => (
        <OfferCard
          key={o.id}
          item={o}
          t={t}
          onBook={onBook}
          onOpenDetails={onOpenDetails}
          isModalOpen={activeModal === o.id}
          onOpenModal={() => onOpenModal(o.id)}
          onCloseModal={onCloseModal}
        />
      ))}
    </div>
  );
}
