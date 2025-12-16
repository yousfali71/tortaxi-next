"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

const useResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleResetPassword = async ({ password }) => {
    const email = localStorage.getItem("resetEmail");

    if (!email) {
      toast.error("Missing email. Please restart the process.");
      router.push("/forgot-password");
      return;
    }

    try {
      setLoading(true);

      const formData = new URLSearchParams();
      formData.append("email", email);
      formData.append("new_password", password);

      await axios.post("https://tortaxi.se/api/change-password", formData, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      toast.success("Password updated! You can now log in.");
      localStorage.removeItem("resetEmail");
      router.push("/signin");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Something went wrong. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return { handleResetPassword, loading };
};

export default useResetPassword;
