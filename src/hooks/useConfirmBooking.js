import axios from "axios";

export const useConfirmBooking = () => {
  const submitBooking = async (bookingData) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.error("❌ No token found. User must be logged in.");
        return false;
      }

      const payload = {
        pickup_lat: bookingData.pickupCoords.lat,
        pickup_lng: bookingData.pickupCoords.lng,
        dropoff_lat: bookingData.dropoffCoords.lat,
        dropoff_lng: bookingData.dropoffCoords.lng,
        pickup_address: bookingData.pickup,
        dropoff_address: bookingData.dropoff,
        passengers: bookingData.passengers,
        cost: bookingData.price,
        booking_time: bookingData.date, // ✅ Use selected time
        distance: bookingData.distance,
        duration: bookingData.duration,
      };

      const formData = new URLSearchParams(payload); // ✅ convert to form-encoded

      console.log("📦 Sending payload to backend (URL-encoded):", payload);

      const res = await axios.post("https://tortaxi.se/api/books", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      if (res.data.is_success) {
        console.log("✅ Booking confirmed:", res.data);
        return true;
      } else {
        console.error("❌ Booking failed:", res.data);
        return false;
      }
    } catch (error) {
      console.error(
        "❌ Booking submission failed:",
        error.response?.data || error.message
      );
      return false;
    }
  };

  return submitBooking;
};
