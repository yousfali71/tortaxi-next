import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage

import languageReducer from "../slices/languageSlice";
import authReducer from "../slices/userSlice";
import bookingReducer from "../slices/bookingSlice";
import tripsReducer from "../slices/tripsSlice";

// Configure which slices to persist
const bookingPersistConfig = {
  key: "booking",
  storage,
  whitelist: [
    "pickup",
    "dropoff",
    "dateTime",
    "passengers",
    "pickupCoords",
    "dropoffCoords",
  ],
};

const persistedBookingReducer = persistReducer(
  bookingPersistConfig,
  bookingReducer
);

export const store = configureStore({
  reducer: {
    language: languageReducer,
    booking: persistedBookingReducer,
    auth: authReducer,
    trips: tripsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
