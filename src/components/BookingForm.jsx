"use client";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLanguage } from "../hooks/useLanguage";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { setBooking } from "../slices/bookingSlice";
import { useSubmitBooking } from "../hooks/useSubmitBooking";
import {
  bookingSchema,
  defaultBookingValues,
} from "../features/booking/bookingFormSchema";
import { useBookingLocationHandlers } from "../features/booking/useBookingLocationHandlers";
import MapModal from "../features/booking/MapModal";
import LocationInput from "../features/booking/LocationInput";
import DatePassengerField from "../features/booking/DatePassengerField";
import texts from "../lang/texts";
import "./BookingForm.css";

const BookingForm = () => {
  const { language } = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch();
  const { submitBooking } = useSubmitBooking();

  // Get saved booking data from Redux
  const savedBooking = useSelector((state) => state.booking);
  const isAuthenticated = useSelector((state) => !!state.auth.token);

  const {
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(bookingSchema),
    defaultValues: defaultBookingValues,
  });

  const {
    pickupCoords,
    dropoffCoords,
    loadingType,
    showMap,
    setShowMap,
    mapType,
    handleUseLocation,
    openMap,
    handleMapSelect,
    handleAutoSelect,
  } = useBookingLocationHandlers(
    setValue,
    savedBooking.pickupCoords,
    savedBooking.dropoffCoords
  );

  const isRestoringRef = useRef(false);

  // Restore saved data on mount (only once)
  useEffect(() => {
    if (savedBooking.pickup || savedBooking.dropoff || savedBooking.dateTime) {
      isRestoringRef.current = true;
      setValue("pickup", savedBooking.pickup);
      setValue("dropoff", savedBooking.dropoff);

      // Convert ISO string back to datetime-local format (YYYY-MM-DDTHH:mm)
      if (savedBooking.dateTime) {
        const date = new Date(savedBooking.dateTime);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const formattedDate = `${year}-${month}-${day}T${hours}:${minutes}`;
        setValue("dateTime", formattedDate);
      }

      setValue("passengers", savedBooking.passengers || 1);

      // Allow saves after restoration is complete
      setTimeout(() => {
        isRestoringRef.current = false;
      }, 100);
    }
  }, []); // Watch form values and auto-save to Redux (debounced)
  const watchedValues = watch();
  useEffect(() => {
    // Don't save during restoration
    if (isRestoringRef.current) return;

    const timeoutId = setTimeout(() => {
      const { pickup, dropoff, dateTime, passengers } = watchedValues;

      // Only save if there's actual data and it's different from current Redux state
      if (pickup || dropoff || dateTime) {
        // Convert dateTime to ISO string if it's a Date object
        const dateTimeString =
          dateTime instanceof Date ? dateTime.toISOString() : dateTime;

        // Check if data actually changed to prevent unnecessary dispatches
        const hasChanged =
          pickup !== savedBooking.pickup ||
          dropoff !== savedBooking.dropoff ||
          dateTimeString !== savedBooking.dateTime ||
          passengers !== savedBooking.passengers;

        if (hasChanged) {
          dispatch(
            setBooking({
              pickup,
              dropoff,
              dateTime: dateTimeString,
              passengers,
              pickupCoords,
              dropoffCoords,
            })
          );
        }
      }
    }, 500); // Debounce by 500ms

    return () => clearTimeout(timeoutId);
  }, [
    watchedValues.pickup,
    watchedValues.dropoff,
    watchedValues.dateTime,
    watchedValues.passengers,
    pickupCoords,
    dropoffCoords,
  ]);

  const handleSubmitForm = (data) => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      // Convert dateTime to ISO string before saving to Redux
      const dateTimeString =
        data.dateTime instanceof Date
          ? data.dateTime.toISOString()
          : data.dateTime;

      // Save current data to Redux
      dispatch(
        setBooking({
          pickup: data.pickup,
          dropoff: data.dropoff,
          dateTime: dateTimeString,
          passengers: data.passengers,
          pickupCoords,
          dropoffCoords,
        })
      );

      // Redirect to sign-in with return URL
      navigate("/signin?redirect=/");
      return;
    }

    // User is authenticated, proceed with booking
    submitBooking({ formData: data, pickupCoords, dropoffCoords });
  };

  return (
    <div id="booking-form" className="container my-5 pt-5">
      <form
        className="booking-card mx-auto px-3 py-4 px-md-5"
        onSubmit={handleSubmit(handleSubmitForm)}
      >
        <h5 className="fw-bold mb-4">{texts[language].book}</h5>
        <div className="row g-4">
          <div className="col-md-6">
            <LocationInput
              labelKey={texts[language].pickup}
              name="pickup"
              control={control}
              setValue={setValue}
              errors={errors}
              loadingType={loadingType}
              onGeolocate={handleUseLocation}
              onMapSelect={openMap}
              onAutoSelect={handleAutoSelect}
            />
            <LocationInput
              labelKey={texts[language].dropoff}
              name="dropoff"
              control={control}
              setValue={setValue}
              errors={errors}
              loadingType={loadingType}
              onGeolocate={handleUseLocation}
              onMapSelect={openMap}
              onAutoSelect={handleAutoSelect}
            />
          </div>

          <div className="col-md-6">
            <DatePassengerField control={control} errors={errors} />
          </div>
        </div>

        <button type="submit" className="btn btn-warning text-white mt-3">
          {texts[language].submit || "Submit"}
        </button>
      </form>

      {showMap && (
        <MapModal
          onSelect={handleMapSelect}
          onClose={() => setShowMap(false)}
          initialCoords={mapType === "pickup" ? pickupCoords : dropoffCoords}
        />
      )}
    </div>
  );
};

export default BookingForm;
