// slices/languageSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  current:
    typeof window !== "undefined"
      ? localStorage.getItem("language") || "SV"
      : "SV",
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.current = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("language", action.payload);
      }
    },
    toggleLanguage: (state) => {
      state.current = state.current === "en" ? "sv" : "en";
      if (typeof window !== "undefined") {
        localStorage.setItem("language", state.current);
      }
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
