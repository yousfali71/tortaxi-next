"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

const useForgetPassword = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleForgetPassword = async (data) => {
    try {
      setLoading(true);
      const formData = new URLSearchParams();
      formData.append("email", data.email);

      await axios.post("https://tortaxi.se/api/forget-password", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      localStorage.setItem("resetEmail", data.email);
      toast.success("Verification code sent to your email.");
      router.push("/verify-code");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { handleForgetPassword, loading };
};

export default useForgetPassword;
