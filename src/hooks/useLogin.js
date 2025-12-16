"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { useState } from "react";
import axios from "axios";
import { setUser } from "../slices/userSlice";
import { toast } from "react-toastify";

const useLogin = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (data) => {
    try {
      setErrorMsg("");
      setLoading(true);

      const formData = new URLSearchParams();
      formData.append("email", data.email);
      formData.append("password", data.password);

      const res = await axios.post("https://tortaxi.se/api/login", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const { token, ...user } = res.data.data;
      if (token) {
        dispatch(setUser({ token, user }));
        localStorage.setItem("token", token);
        localStorage.setItem("userInfo", JSON.stringify(user));
        console.log("done");

        // Check for redirect parameter
        const redirectPath = searchParams.get("redirect") || "/";
        router.push(redirectPath);
        toast.success("Welcome back!");

        setTimeout(() => {
          document
            .getElementById("booking-form")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        setErrorMsg("Login succeeded but no token was returned.");
      }
    } catch (err) {
      const validationErrors = err.response?.data?.errors;
      if (validationErrors) {
        const firstKey = Object.keys(validationErrors)[0];
        setErrorMsg(validationErrors[firstKey][0]);
      } else {
        setErrorMsg(
          err.response?.data?.message ||
            err.response?.data?.error ||
            "Login failed. Please check your credentials."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, loading, errorMsg, setErrorMsg };
};

export default useLogin;
