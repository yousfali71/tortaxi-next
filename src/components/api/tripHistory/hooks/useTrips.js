import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTripsByUser,
  setFilter,
  selectTrip,
  toggleOpenId,
  selectTripsFiltered,
  selectSelectedTrip,
  selectOpenId,
  selectStatus,
  selectError,
  selectTripsFilter,
} from "../../../../slices/tripsSlice";

export default function useTrips() {
  const dispatch = useDispatch();
  const filtered = useSelector(selectTripsFiltered);
  const selected = useSelector(selectSelectedTrip);
  const openId = useSelector(selectOpenId);
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);
  const filter = useSelector(selectTripsFilter);

  useEffect(() => {
    dispatch(fetchTripsByUser());
  }, [dispatch]);

  const loading = status === "loading";

  return {
    filtered,
    selected,
    openId,
    loading,
    error,
    filter,
    setFilter: (k) => dispatch(setFilter(k)),
    onSelect: (trip, isMobile) => {
      dispatch(selectTrip(trip.id));
      if (isMobile) dispatch(toggleOpenId(trip.id));
    },
    setOpenId: (id) => dispatch(toggleOpenId(id)),
  };
}
