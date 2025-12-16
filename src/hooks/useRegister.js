"use client";
// src/hooks/useRegister.js
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUser } from "../slices/userSlice";

const useRegister = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async (data) => {
    try {
      setErrorMsg("");

      const formData = new URLSearchParams();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("password", data.password);

      const response = await axios.post(
        "https://tortaxi.se/api/register",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      const resData = response.data;

      if (resData?.is_success && resData?.data?.token) {
        const { token, ...user } = resData.data;

        dispatch(setUser({ token, user }));
        localStorage.setItem("token", token);
        localStorage.setItem("userInfo", JSON.stringify(user));

        toast.success("Registered & Logged in!");
        router.push("/");
      } else {
        const message =
          resData?.message || "Registration failed. Please try again.";
        setErrorMsg(message);
        toast.error(message);
      }
    } catch (err) {
      const validationErrors = err.response?.data?.errors;
      if (validationErrors) {
        const firstKey = Object.keys(validationErrors)[0];
        const errorMessage = validationErrors[firstKey][0];
        setErrorMsg(errorMessage);
        toast.error(errorMessage);
      } else {
        const fallback =
          err.response?.data?.message || "Something went wrong. Try again.";
        setErrorMsg(fallback);
        toast.error(fallback);
      }
    }
  };

  return { handleRegister, errorMsg, setErrorMsg };
};

export default useRegister;
