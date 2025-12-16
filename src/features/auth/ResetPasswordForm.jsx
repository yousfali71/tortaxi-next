"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaLock } from "react-icons/fa";
import InputField from "../InputField";
import useResetPassword from "../../hooks/useResetPassword";
import { useLanguage } from "../../hooks/useLanguage";

const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function ResetPasswordForm() {
  const { language } = useLanguage();
  const { handleResetPassword, loading } = useResetPassword();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    await handleResetPassword(data);
  };

  return (
    <div className="w-100">
      <h3 className="text-center mb-3 fw-bold">
        {language === "SV" ? "Återställ lösenord" : "Reset Password"}
      </h3>
      <p className="text-center text-muted small mb-4">
        {language === "SV"
          ? "Ange ditt nya lösenord"
          : "Enter your new password"}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          icon={<FaLock />}
          type="password"
          name="password"
          placeholder={language === "SV" ? "Nytt lösenord" : "New Password"}
          register={register}
          error={errors.password?.message}
          isPassword={true}
          showPassword={showPassword}
          togglePassword={() => setShowPassword(!showPassword)}
        />

        <InputField
          icon={<FaLock />}
          type="password"
          name="confirmPassword"
          placeholder={
            language === "SV" ? "Bekräfta lösenord" : "Confirm Password"
          }
          register={register}
          error={errors.confirmPassword?.message}
          isPassword={true}
          showPassword={showConfirmPassword}
          togglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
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
              {language === "SV" ? "Återställer..." : "Resetting..."}
            </>
          ) : language === "SV" ? (
            "Återställ lösenord"
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </div>
  );
}
