"use client";
import React, { useMemo, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import RouteSwap from "../../../components/offersPreview/components/RouteSwap";
import LocationInput from "../../../components/LocationInput";
import { useLanguage } from "../../../hooks/useLanguage";
import { bookOffer } from "../offersApi";
import { toast } from "react-toastify";
import AirportBookingConfirmation from "./AirportBookingConfirmation";

export default function OfferCard({
  item,
  isModalOpen,
  onOpenModal,
  onCloseModal,
}) {
  const { language } = useLanguage();
  const isSV = language === "SV";
  const router = useRouter();
  const user = useSelector((state) => state.auth?.user);

  // Resolve endpoints (From / To)
  const [leftInit, rightInit] = useMemo(() => {
    if (item?.from || item?.to) return [item.from || "", item.to || ""];
    const title = String(item?.title || "");
    const parts = title.includes("⇄")
      ? title.split("⇄")
      : title.includes("→")
      ? title.split("→")
      : [];
    return parts.length >= 2 ? [parts[0].trim(), parts[1].trim()] : ["", ""];
  }, [item]);

  const [swap, setSwap] = useState(false);
  const [formStep, setFormStep] = useState(1); // 1: Route, 2: Address/DateTime, 3: Car/Luggage
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  // Close this card's form when another modal opens
  useEffect(() => {
    if (!isModalOpen && formStep > 1) {
      setFormStep(1);
    }
  }, [isModalOpen, formStep]);

  const left = swap ? rightInit : leftInit;
  const right = swap ? leftInit : rightInit;

  const imgSrc = item?.img || "/assets/cities/placeholder.png";
  const priceSmall =
    item?.priceSmall ??
    item?.prices?.small ??
    item?.price_for_small_car ??
    null;
  const priceBig =
    item?.priceBig ?? item?.prices?.big ?? item?.price_for_big_car ?? null;

  const baseTripUrl =
    item?.href || (item?.id ? `/offers/${item.id}` : "/offers");
  const dir = swap ? "from" : "to";

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      address: "",
      address_lat: null,
      address_lng: null,
      date: "",
      time: "",
      carType: "",
      bigBags: 0,
      smallBags: 0,
    },
  });

  const validateTimeNotPast = (date, time) => {
    if (!date || !time) return true;
    const selected = new Date(`${date}T${time}`);
    return selected > new Date();
  };
  const isTimeInvalid = () =>
    !validateTimeNotPast(watch("date"), watch("time"));

  const handleAutoSelect = (_field, coords) => {
    if (coords?.lat != null) setValue("address_lat", coords.lat);
    if (coords?.lng != null) setValue("address_lng", coords.lng);
  };

  const selectedCar = watch("carType");
  const watchedAddress = watch("address");
  const watchedDate = watch("date");
  const watchedTime = watch("time");

  const currentPrice =
    selectedCar === "small"
      ? priceSmall
      : selectedCar === "big"
      ? priceBig
      : null;

  const canProceedToStep2 = true; // Route is always ready
  const canProceedToStep3 =
    watchedAddress && watchedDate && watchedTime && !isTimeInvalid();

  // Lock body scroll when modals are open
  useEffect(() => {
    if (showConfirmModal || showSuccess) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showConfirmModal, showSuccess]);

  const onSubmit = (form) => {
    if (!form.carType) {
      alert(isSV ? "Välj biltyp." : "Please choose a car type.");
      return;
    }

    const payload = {
      ...item,
      from: left,
      to: right,
      dir,
      address: form.address,
      address_lat: form.address_lat,
      address_lng: form.address_lng,
      date: form.date,
      time: form.time,
      carType: form.carType,
      chosenPrice: currentPrice,
      priceSmall,
      priceBig,
      prices: { small: priceSmall, big: priceBig },
      img: imgSrc,
      // TODO: Backend needs to support bags_big and bags_small
      bags_big: form.bigBags || 0,
      bags_small: form.smallBags || 0,
    };

    if (!user) {
      router.push(
        `/signup?redirect=${encodeURIComponent(`${baseTripUrl}?dir=${dir}`)}`
      );
      return;
    }

    // Show confirmation modal instead of navigating
    setBookingData(payload);
    setShowConfirmModal(true);
  };

  const handleConfirmBooking = async () => {
    try {
      setSubmitting(true);

      const payload = {
        offer_id: bookingData.id,
        car: bookingData.carType,
        address: bookingData.address,
        date: bookingData.date,
        time: bookingData.time,
        bags_big: bookingData.bags_big || 0,
        bags_small: bookingData.bags_small || 0,
      };

      await bookOffer(payload);

      // Show success
      setShowConfirmModal(false);
      setShowSuccess(true);

      toast.success(isSV ? "Bokningen lyckades!" : "Booking successful!");
    } catch (e) {
      console.error("[OfferBooking] FAILED:", e);
      toast.error(isSV ? "Fel vid bokning." : "Booking failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article
      className="offerCard"
      itemScope
      itemType="https://schema.org/Offer"
    >
      <div className="offerCard__media">
        <img
          src={imgSrc}
          alt={`${left} ⇄ ${right}`}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.dataset.fallback !== "1") {
              e.currentTarget.dataset.fallback = "1";
              e.currentTarget.src = "/assets/cities/placeholder.png";
            }
          }}
        />
        <meta itemProp="priceCurrency" content="SEK" />
      </div>

      <div className="offerCard__body">
        <h3 className="offerCard__title d-flex align-items-center gap-2 m-0">
          <span className="offerCard__city">{left}</span>
          <RouteSwap onSwap={() => setSwap((s) => !s)} />
          <span className="offerCard__subtitle">{right}</span>
        </h3>
        <small className="text-muted">
          {isSV
            ? "Klicka på pilarna för att byta riktning"
            : "Click arrows to reverse"}
        </small>

        {/* Progress Indicator */}
        {formStep > 1 && (
          <div className="booking-progress mt-3">
            <div className="progress-steps">
              <div className={`progress-step ${formStep >= 1 ? "active" : ""}`}>
                <div className="step-number">1</div>
                <div className="step-label">{isSV ? "Rutt" : "Route"}</div>
              </div>
              <div className="progress-line"></div>
              <div className={`progress-step ${formStep >= 2 ? "active" : ""}`}>
                <div className="step-number">2</div>
                <div className="step-label">
                  {isSV ? "Detaljer" : "Details"}
                </div>
              </div>
              <div className="progress-line"></div>
              <div className={`progress-step ${formStep >= 3 ? "active" : ""}`}>
                <div className="step-number">3</div>
                <div className="step-label">{isSV ? "Bil" : "Car"}</div>
              </div>
            </div>
          </div>
        )}

        {formStep === 1 ? (
          /* Step 1: Route Confirmation */
          <div className="pt-3 booking-step">
            <div className="route-preview-card">
              <div className="route-icon">
                <i className="bi bi-airplane-fill"></i>
              </div>
              <div className="route-info">
                <h4>{isSV ? "Flygplatstransfer" : "Airport Transfer"}</h4>
                <p className="route-path">
                  {left} <i className="bi bi-arrow-left-right"></i> {right}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-warning w-100 text-black fw-bold py-3 mt-3 continue-btn"
              onClick={() => {
                onOpenModal();
                setFormStep(2);
              }}
            >
              {isSV ? "Fortsätt" : "Continue"}
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        ) : formStep === 2 ? (
          /* Step 2: Address & Date/Time */
          <div className="pt-3 booking-step">
            <button
              type="button"
              className="btn btn-link p-0 mb-3 text-decoration-none back-btn"
              onClick={() => {
                onCloseModal();
                setFormStep(1);
              }}
            >
              <i className="bi bi-arrow-left me-2"></i>
              {isSV ? "Tillbaka" : "Back"}
            </button>

            <div className="form-section">
              <div className="section-header">
                <i className="bi bi-geo-alt-fill"></i>
                <h5>
                  {left.toLowerCase().includes("airport")
                    ? isSV
                      ? "Avlämningsadress"
                      : "Dropoff Address"
                    : isSV
                    ? "Upphämtningsadress"
                    : "Pickup Address"}
                </h5>
              </div>
              <LocationInput
                labelKey={isSV ? "Adress" : "Address"}
                name="address"
                control={control}
                errors={errors}
                onAutoSelect={handleAutoSelect}
                rules={{
                  required: isSV
                    ? "Adress är obligatoriskt"
                    : "Address is required",
                }}
              />
            </div>

            <div className="form-section">
              <div className="section-header">
                <i className="bi bi-calendar-event-fill"></i>
                <h5>{isSV ? "Datum & Tid" : "Date & Time"}</h5>
              </div>
              <div className="row g-2">
                <div className="col-6">
                  <label className="form-label small text-muted">
                    {isSV ? "Datum" : "Date"}
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    onChange={(e) => setValue("date", e.target.value)}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small text-muted">
                    {isSV ? "Tid" : "Time"}
                  </label>
                  <input
                    type="time"
                    className={`form-control ${
                      isTimeInvalid() ? "is-invalid" : ""
                    }`}
                    onChange={(e) => setValue("time", e.target.value)}
                    required
                    onBlur={(e) => {
                      if (!validateTimeNotPast(watch("date"), e.target.value)) {
                        alert(
                          isSV ? "Tiden har passerat" : "Time is in the past"
                        );
                      }
                    }}
                  />
                  {isTimeInvalid() && (
                    <div className="invalid-feedback">
                      {isSV ? "Tiden har passerat" : "Time is in the past"}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-warning w-100 text-black fw-bold py-3 mt-3 continue-btn"
              onClick={() => setFormStep(3)}
              disabled={!canProceedToStep3}
            >
              {isSV ? "Nästa: Välj bil" : "Next: Select Car"}
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        ) : (
          /* Step 3: Car Selection & Luggage */
          <form className="pt-3 booking-step" onSubmit={handleSubmit(onSubmit)}>
            <button
              type="button"
              className="btn btn-link p-0 mb-3 text-decoration-none back-btn"
              onClick={() => {
                setFormStep(2);
              }}
            >
              <i className="bi bi-arrow-left me-2"></i>
              {isSV ? "Tillbaka" : "Back"}
            </button>

            <div className="form-section">
              <div className="section-header">
                <i className="bi bi-car-front-fill"></i>
                <h5>{isSV ? "Välj biltyp" : "Select Car Type"}</h5>
              </div>
              <div className="car-selection">
                <label className="car-option">
                  <input
                    type="radio"
                    name={`carType-${item?.id}`}
                    value="small"
                    onChange={() => setValue("carType", "small")}
                  />
                  <div className="car-card">
                    <i className="bi bi-car-front-fill"></i>
                    <div className="car-name">
                      {isSV ? "Liten Taxi" : "Small Taxi"}
                    </div>
                    <div className="car-price">{priceSmall ?? "—"} kr</div>
                  </div>
                </label>
                <label className="car-option">
                  <input
                    type="radio"
                    name={`carType-${item?.id}`}
                    value="big"
                    onChange={() => setValue("carType", "big")}
                  />
                  <div className="car-card">
                    <i className="bi bi-truck-front-fill"></i>
                    <div className="car-name">
                      {isSV ? "Stor Taxi" : "Big Taxi"}
                    </div>
                    <div className="car-price">{priceBig ?? "—"} kr</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <i className="bi bi-suitcase-lg-fill"></i>
                <h5>{isSV ? "Bagage (valfritt)" : "Luggage (optional)"}</h5>
              </div>
              <div className="row g-3">
                <div className="col-6">
                  <label className="form-label small">
                    {isSV ? "Stora väskor" : "Big bags"}
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max="10"
                    defaultValue="0"
                    onChange={(e) =>
                      setValue("bigBags", parseInt(e.target.value) || 0)
                    }
                  />
                </div>
                <div className="col-6">
                  <label className="form-label small">
                    {isSV ? "Små väskor" : "Small bags"}
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max="10"
                    defaultValue="0"
                    onChange={(e) =>
                      setValue("smallBags", parseInt(e.target.value) || 0)
                    }
                  />
                </div>
              </div>
            </div>

            {selectedCar && (
              <div className="price-summary">
                <div className="price-label">
                  {isSV ? "Totalt pris" : "Total Price"}
                </div>
                <div className="price-amount">
                  {currentPrice != null ? `${currentPrice} kr` : "—"}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-warning w-100 text-black fw-bold py-3 mt-3 book-btn"
              disabled={!selectedCar}
            >
              <i className="bi bi-check-circle-fill me-2"></i>
              {isSV ? "Bekräfta bokning" : "Confirm Booking"}
            </button>
          </form>
        )}
      </div>

      {/* Premium Confirmation Modal - Rendered via Portal */}
      {showConfirmModal &&
        bookingData &&
        createPortal(
          <div
            className="booking-confirm-overlay"
            onClick={() => setShowConfirmModal(false)}
          >
            <div
              className="booking-confirm-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setShowConfirmModal(false)}
                aria-label="Close"
              >
                <i className="bi bi-x-lg"></i>
              </button>

              <div className="modal-header-section">
                <div className="modal-icon">
                  <i className="bi bi-airplane-fill"></i>
                </div>
                <h3 className="modal-title">
                  {isSV ? "Bekräfta din bokning" : "Confirm Your Booking"}
                </h3>
              </div>

              <div className="modal-route-display">
                <div className="route-endpoint">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>{bookingData.from}</span>
                </div>
                <div className="route-arrow">
                  <i className="bi bi-arrow-left-right"></i>
                </div>
                <div className="route-endpoint">
                  <i className="bi bi-flag-fill"></i>
                  <span>{bookingData.to}</span>
                </div>
              </div>

              <div className="modal-details-grid">
                <div className="detail-item">
                  <i className="bi bi-geo-alt"></i>
                  <div className="detail-content">
                    <span className="detail-label">
                      {isSV ? "Adress" : "Address"}
                    </span>
                    <span className="detail-value">{bookingData.address}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <i className="bi bi-calendar-event"></i>
                  <div className="detail-content">
                    <span className="detail-label">
                      {isSV ? "Datum" : "Date"}
                    </span>
                    <span className="detail-value">{bookingData.date}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <i className="bi bi-clock"></i>
                  <div className="detail-content">
                    <span className="detail-label">
                      {isSV ? "Tid" : "Time"}
                    </span>
                    <span className="detail-value">{bookingData.time}</span>
                  </div>
                </div>

                <div className="detail-item">
                  <i className="bi bi-car-front-fill"></i>
                  <div className="detail-content">
                    <span className="detail-label">{isSV ? "Bil" : "Car"}</span>
                    <span className="detail-value">
                      {bookingData.carType === "small"
                        ? isSV
                          ? "Liten Taxi"
                          : "Small Taxi"
                        : isSV
                        ? "Stor Taxi"
                        : "Big Taxi"}
                    </span>
                  </div>
                </div>

                {(bookingData.bags_big > 0 || bookingData.bags_small > 0) && (
                  <div className="detail-item">
                    <i className="bi bi-suitcase-lg-fill"></i>
                    <div className="detail-content">
                      <span className="detail-label">
                        {isSV ? "Bagage" : "Luggage"}
                      </span>
                      <span className="detail-value">
                        {bookingData.bags_big > 0 &&
                          `${bookingData.bags_big} ${isSV ? "stora" : "big"}`}
                        {bookingData.bags_big > 0 &&
                          bookingData.bags_small > 0 &&
                          ", "}
                        {bookingData.bags_small > 0 &&
                          `${bookingData.bags_small} ${isSV ? "små" : "small"}`}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-price-section">
                <span className="price-label">
                  {isSV ? "Totalt pris" : "Total Price"}
                </span>
                <span className="price-value">
                  {bookingData.chosenPrice} kr
                </span>
              </div>

              <div className="modal-actions">
                <button
                  className="btn-cancel"
                  onClick={() => setShowConfirmModal(false)}
                  disabled={submitting}
                >
                  {isSV ? "Avbryt" : "Cancel"}
                </button>
                <button
                  className="btn-confirm"
                  onClick={handleConfirmBooking}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      {isSV ? "Bokar..." : "Booking..."}
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle-fill me-2"></i>
                      {isSV ? "Bekräfta & Boka" : "Confirm & Book"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Success Modal - Rendered via Portal */}
      {showSuccess &&
        createPortal(
          <AirportBookingConfirmation
            onClose={() => {
              setShowSuccess(false);
              setFormStep(1);
              setBookingData(null);
            }}
          />,
          document.body
        )}
    </article>
  );
}
