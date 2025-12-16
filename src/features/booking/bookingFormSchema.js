import * as yup from "yup";

export const bookingSchema = yup.object().shape({
  pickup: yup.string().required("Required"),
  dropoff: yup.string().required("Required"),
  dateTime: yup
    .date()
    .required("Required")
    .min(new Date(), "Booking time must be now or in the future"),
  passengers: yup
    .number()
    .typeError("Must be a number")
    .required("Required")
    .min(1, "At least one passenger")
    .max(6, "Maximum of 6 passengers"),
});

export const defaultBookingValues = {
  pickup: "",
  dropoff: "",
  dateTime: "",
  passengers: 1,
};
