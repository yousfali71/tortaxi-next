"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { FaMoneyBillWave, FaMapMarkedAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { clearBooking } from "../slices/bookingSlice";
import { useLanguage } from "../hooks/useLanguage";
import texts from "../lang/texts";
import { useConfirmBooking } from "../hooks/useConfirmBooking";
import "./confirmationModal.css"; // ✅ Import your CSS here

const ConfirmationModal = ({ show, onHide, bookingData, price, distance }) => {
  const [loading, setLoading] = useState(false);
  const { language } = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch();

  const submitBooking = useConfirmBooking(); // hook from your app

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onHide();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onHide]);

  if (!show) return null;

  const handleConfirm = async () => {
    if (!bookingData) return alert("Booking data is missing!");
    setLoading(true);
    const success = await submitBooking(bookingData);
    setLoading(false);
    if (success) {
      onHide();
      localStorage.removeItem("torBooking");
      // Clear Redux booking data after successful submission
      dispatch(clearBooking());
      router.push("/success-animation");
    } else {
      alert(texts[language].confirmationFailed || "Failed to confirm booking.");
    }
  };

  return createPortal(
    <div className="confirmation-modal-backdrop" onClick={onHide}>
      <div className="confirmation-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onHide}>
          <IoClose size={24} />
        </button>

        <h2>{texts[language].confirmRide || "Confirm Your Ride"}</h2>

        <div className="info-section">
          <div className="info-item">
            <FaMoneyBillWave size={20} className="icon" />
            <span>
              {texts[language].cost || "Cost"}:{" "}
              <strong className="highlight">{price} kr</strong>
            </span>
          </div>
          <p className="note">
            {texts[language].paidCash || "Paid cash to the driver"}
          </p>

          <div className="info-item">
            <FaMapMarkedAlt size={20} className="icon" />
            <span>
              {texts[language].distance || "Distance"}:{" "}
              <strong className="highlight">{distance} km</strong>
            </span>
          </div>
        </div>

        <div className="btn-group">
          <button className="btn cancel" onClick={onHide} disabled={loading}>
            {texts[language].cancel || "Cancel"}
          </button>

          <button
            className="btn confirm"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading
              ? (texts[language].confirming || "Confirming...") + "..."
              : texts[language].confirm || "Confirm"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmationModal;
