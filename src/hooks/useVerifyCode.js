"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

const useVerifyCode = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCodeVerification = async ({ code }) => {
    const email = localStorage.getItem("resetEmail");

    if (!email) {
      toast.error("Missing email. Please go back to Forgot Password.");
      router.push("/forgot-password");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        `https://tortaxi.se/api/verification-code?email=${email}&code=${code}`
      );

      toast.success("Code verified!");
      router.push("/reset-password");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Invalid code or expired. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return { handleCodeVerification, loading };
};

export default useVerifyCode;
