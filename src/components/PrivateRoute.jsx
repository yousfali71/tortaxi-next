"use client";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const PrivateRoute = ({ children, redirectTo = "/signup" }) => {
  const token = useSelector((state) => state.auth.token);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push(redirectTo);
    }
  }, [token, router, redirectTo]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
};

export default PrivateRoute;
