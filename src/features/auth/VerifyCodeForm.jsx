"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaKey } from "react-icons/fa";
import InputField from "../InputField";
import useVerifyCode from "../../hooks/useVerifyCode";
import { useLanguage } from "../../hooks/useLanguage";

const verifyCodeSchema = yup.object({
  code: yup
    .string()
    .required("Verification code is required")
    .length(6, "Code must be 6 digits"),
});

export default function VerifyCodeForm() {
  const { language } = useLanguage();
  const { handleCodeVerification, loading } = useVerifyCode();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(verifyCodeSchema),
  });

  const onSubmit = async (data) => {
    await handleCodeVerification(data);
  };

  return (
    <div className="w-100">
      <h3 className="text-center mb-3 fw-bold">
        {language === "SV" ? "Verifiera kod" : "Verify Code"}
      </h3>
      <p className="text-center text-muted small mb-4">
        {language === "SV"
          ? "Ange den 6-siffriga koden som skickades till din e-post"
          : "Enter the 6-digit code sent to your email"}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          icon={<FaKey />}
          type="text"
          name="code"
          placeholder={language === "SV" ? "6-siffrig kod" : "6-digit code"}
          register={register}
          error={errors.code?.message}
        />

        <button
          type="submit"
          className="btn btn-warning w-100 fw-bold text-dark py-2 mt-3"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              {language === "SV" ? "Verifierar..." : "Verifying..."}
            </>
          ) : language === "SV" ? (
            "Verifiera"
          ) : (
            "Verify"
          )}
        </button>
      </form>
    </div>
  );
}
