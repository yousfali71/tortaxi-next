"use client";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { logout } from "../slices/userSlice";

export const useLogout = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());

    router.replace("/");
  };

  return { logout: handleLogout };
};
