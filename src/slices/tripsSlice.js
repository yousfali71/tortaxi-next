import {
  createAsyncThunk,
  createSlice,
  createSelector,
} from "@reduxjs/toolkit";
import { getUserTrackingTrips } from "../components/api/trips";
import { selectUserId } from "./userSlice";

export const fetchTripsByUser = createAsyncThunk(
  "trips/fetchByUser",
  async (_, { getState, rejectWithValue }) => {
    const userId = selectUserId(getState());
    if (!userId) return rejectWithValue("No userId");
    const resp = await getUserTrackingTrips(userId);
    if (!resp.ok) return rejectWithValue(resp.error || `HTTP ${resp.status}`);
    return resp.data;
  }
);

const initialState = {
  items: [],
  status: "idle",
  error: null,
  filter: "all", // "all" | "small" | "big"
  selectedId: null,
  openId: null, // mobile accordion/map
};

const tripsSlice = createSlice({
  name: "trips",
  initialState,
  reducers: {
    setFilter: (s, { payload }) => {
      s.filter = payload;
    },
    selectTrip: (s, { payload }) => {
      s.selectedId = payload;
    },
    toggleOpenId: (s, { payload }) => {
      s.openId = s.openId === payload ? null : payload;
    },
    clearTrips: () => initialState,
  },
  extraReducers: (b) => {
    b.addCase(fetchTripsByUser.pending, (s) => {
      s.status = "loading";
      s.error = null;
    });
    b.addCase(fetchTripsByUser.fulfilled, (s, { payload }) => {
      s.status = "succeeded";
      s.items = payload;
      s.selectedId = payload[0]?.id ?? null;
    });
    b.addCase(fetchTripsByUser.rejected, (s, { payload, error }) => {
      s.status = "failed";
      s.error = payload || error?.message || "Failed to load trips";
      s.items = [];
      s.selectedId = null;
    });
  },
});

export const { setFilter, selectTrip, toggleOpenId, clearTrips } =
  tripsSlice.actions;

export const selectTripsState = (s) => s.trips;
export const selectTripsRaw = (s) => s.trips.items;
export const selectTripsFilter = (s) => s.trips.filter;
export const selectSelectedId = (s) => s.trips.selectedId;
export const selectOpenId = (s) => s.trips.openId;
export const selectStatus = (s) => s.trips.status;
export const selectError = (s) => s.trips.error;

export const selectTripsFiltered = createSelector(
  [selectTripsRaw, selectTripsFilter],
  (items, filter) =>
    filter === "all" ? items : items.filter((t) => t.vehicle === filter)
);

export const selectSelectedTrip = createSelector(
  [selectTripsRaw, selectSelectedId],
  (items, id) => items.find((t) => t.id === id) || null
);

export default tripsSlice.reducer;
