import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pickup: "",
  dropoff: "",
  dateTime: "",
  date: "",
  distance: "",
  estimatedTime: "",
  passengers: 1,
  pickupCoords: null,
  dropoffCoords: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setBooking: (state, action) => {
      return { ...state, ...action.payload };
    },
    clearBooking: () => initialState,
  },
});

export const { setBooking, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
