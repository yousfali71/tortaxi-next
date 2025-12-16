"use client";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { getDistanceInKm } from "../features/booking/helpers";
import { calculateCost } from "../features/booking/calculateCost";
import { setBooking } from "../slices/bookingSlice";
import { toast } from "react-toastify";
import texts from "../lang/texts";

export const useSubmitBooking = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const { language } = useSelector((state) => state.language);
  const user = useSelector((state) => state.auth?.user);

  // Get texts with fallback
  const t = texts[language] || texts.EN || texts.en || {};

  const submitBooking = ({ formData, pickupCoords, dropoffCoords }) => {
    if (!pickupCoords || !dropoffCoords) {
      toast.error(
        t.alertSelectLocations ||
          "Please select both pickup and dropoff locations."
      );
      return;
    }

    if (formData.pickup.trim() === formData.dropoff.trim()) {
      toast.error(
        t.alertDifferentLocations || "Pickup and dropoff cannot be the same."
      );
      return;
    }

    if (!user) {
      router.push("/signup");
      return;
    }

    // ✅ Manual date formatting (local time)
    const selectedDate = formData.dateTime;
    const formattedDate = `${selectedDate.getFullYear()}-${String(
      selectedDate.getMonth() + 1
    ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(
      2,
      "0"
    )}T${String(selectedDate.getHours()).padStart(2, "0")}:${String(
      selectedDate.getMinutes()
    ).padStart(2, "0")}:00`;

    const plainPickupCoords = {
      lat: pickupCoords.lat,
      lng: pickupCoords.lng,
    };
    const plainDropoffCoords = {
      lat: dropoffCoords.lat,
      lng: dropoffCoords.lng,
    };

    const distance = parseFloat(
      getDistanceInKm(pickupCoords, dropoffCoords).toFixed(2)
    );
    const duration = Math.ceil(distance);

    const price = calculateCost({
      distance,
      estimatedTime: duration,
      passengers: formData.passengers,
    });

    const booking = {
      pickup: formData.pickup,
      dropoff: formData.dropoff,
      date: formattedDate,
      distance,
      duration,
      price,
      passengers: formData.passengers,
      pickupCoords: plainPickupCoords,
      dropoffCoords: plainDropoffCoords,
    };

    dispatch(setBooking(booking));
    localStorage.setItem("torBooking", JSON.stringify(booking));
    router.push("/confirmation");
  };

  return { submitBooking };
};
