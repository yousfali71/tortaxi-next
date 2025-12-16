import React from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import "./offerConfirmModal.css";

const OfferConfirmModal = ({
  show,
  onHide,
  from,
  to,
  carLabel,
  price,
  onConfirm,
  labels = {
    title: "Confirm your booking",
    from: "From",
    to: "To",
    car: "Car",
    price: "Price",
    cancel: "Cancel",
    confirm: "Confirm",
  },
}) => {
  if (!show) return null;

  return createPortal(
    <div className="confirmation-modal-backdrop" onClick={onHide}>
      <div className="confirmation-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onHide} aria-label="Close">
          <IoClose size={24} />
        </button>

        <h2>{labels.title}</h2>
        <div className="info-section">
          <div className="info-item">
            {labels.from}: <strong>{from}</strong>
          </div>
          <div className="info-item">
            {labels.to}: <strong>{to}</strong>
          </div>
          <div className="info-item">
            {labels.car}: <strong>{carLabel}</strong>
          </div>
          <div className="info-item">
            {labels.price}:{" "}
            <strong>{price != null ? `${price} kr` : "—"}</strong>
          </div>
        </div>

        <div className="btn-group">
          <button className="btn cancel" onClick={onHide}>
            {labels.cancel}
          </button>
          <button className="btn confirm" onClick={onConfirm}>
            {labels.confirm}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default OfferConfirmModal;
