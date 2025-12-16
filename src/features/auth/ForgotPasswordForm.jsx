"use client";
import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaEnvelope } from "react-icons/fa";
import InputField from "../InputField";
import useForgetPassword from "../../hooks/useForgetPassword";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

const forgotPasswordSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
});

export default function ForgotPasswordForm() {
  const { language } = useLanguage();
  const t = texts[language] || texts["EN"];
  const { handleForgetPassword, loading } = useForgetPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    await handleForgetPassword(data);
  };

  return (
    <div className="w-100">
      <h3 className="text-center mb-3 fw-bold">
        {language === "SV" ? "Glömt lösenord" : "Forgot Password"}
      </h3>
      <p className="text-center text-muted small mb-4">
        {language === "SV"
          ? "Ange din e-postadress så skickar vi dig en verifieringskod"
          : "Enter your email address and we'll send you a verification code"}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          icon={<FaEnvelope />}
          type="email"
          name="email"
          placeholder={t.email}
          register={register}
          error={errors.email?.message}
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
              {language === "SV" ? "Skickar..." : "Sending..."}
            </>
          ) : language === "SV" ? (
            "Skicka kod"
          ) : (
            "Send Code"
          )}
        </button>
      </form>

      <div className="text-center mt-4">
        <Link
          href="/signin"
          className="small text-warning text-decoration-none"
        >
          {language === "SV"
            ? "← Tillbaka till inloggning"
            : "← Back to Sign In"}
        </Link>
      </div>
    </div>
  );
}
