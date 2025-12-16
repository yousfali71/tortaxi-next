// src/slices/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

// 🔄 Load token & user from localStorage on boot
export const loadUserFromStorage = createAsyncThunk(
  "auth/loadUserFromStorage",
  async (_, thunkAPI) => {
    try {
      if (typeof window === "undefined") {
        return thunkAPI.rejectWithValue("Not in browser environment");
      }
      const token = localStorage.getItem("token");
      const userInfoRaw = localStorage.getItem("userInfo");
      const userInfo = userInfoRaw ? JSON.parse(userInfoRaw) : null;

      if (!token || !userInfo) {
        return thunkAPI.rejectWithValue("No token or user in storage");
      }
      return { token, user: userInfo };
    } catch (e) {
      return thunkAPI.rejectWithValue("Corrupt auth storage");
    }
  }
);

const initialState = {
  token: null,
  user: null,
  status: "idle", // "idle" | "loading" | "succeeded" | "failed"
  error: null,
};

const userSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // ✅ call this after login/register
    setUser: (state, action) => {
      const { token, user } = action.payload || {};
      state.token = token || null;
      state.user = user || null;
      // persist
      if (typeof window !== "undefined") {
        if (token && user) {
          localStorage.setItem("token", token);
          localStorage.setItem("userInfo", JSON.stringify(user));
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("userInfo");
        }
      }
    },
    // ✅ logout
    logoutUser: (state) => {
      state.token = null;
      state.user = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUserFromStorage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadUserFromStorage.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loadUserFromStorage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Auth not found in storage";
        state.token = null;
        state.user = null;
        // storage already empty or invalid → ensure cleared
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          localStorage.removeItem("userInfo");
        }
      });
  },
});

export const { setUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;

// 🧭 Selectors (use these everywhere else)
export const selectAuth = (s) => s.auth;
export const selectToken = (s) => s.auth.token;
export const selectUser = (s) => s.auth.user;

// Be tolerant about backend user shape:
export const selectUserId = (s) =>
  s.auth.user?.id ??
  s.auth.user?._id ??
  s.auth.user?.user_id ??
  s.auth.user?.data?.id ??
  null;

// Optional convenience thunk
export const logout = () => (dispatch) => {
  dispatch(logoutUser());
  toast.success("Logged out successfully", { icon: "👋" });
};
