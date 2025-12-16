"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaEnvelope, FaLock } from "react-icons/fa";
import InputField from "../InputField";
import useLogin from "../../hooks/useLogin";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

const signinSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function SignInForm() {
  const { language } = useLanguage();
  const t = texts[language] || texts["EN"];
  const { handleLogin, loading, errorMsg } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signinSchema),
  });

  const onSubmit = async (data) => {
    await handleLogin(data);
  };

  return (
    <div className="w-100">
      <h3 className="text-center mb-4 fw-bold">{t.signinTitle}</h3>

      {errorMsg && (
        <div className="alert alert-danger py-2 small" role="alert">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          icon={<FaEnvelope />}
          type="email"
          name="email"
          placeholder={t.email}
          register={register}
          error={errors.email?.message}
        />

        <InputField
          icon={<FaLock />}
          type="password"
          name="password"
          placeholder={t.password}
          register={register}
          error={errors.password?.message}
          isPassword={true}
          showPassword={showPassword}
          togglePassword={() => setShowPassword(!showPassword)}
        />

        <div className="text-end mb-3">
          <Link
            href="/forgot-password"
            className="small text-warning text-decoration-none"
          >
            {language === "SV" ? "Glömt lösenord?" : "Forgot Password?"}
          </Link>
        </div>

        <button
          type="submit"
          className="btn btn-warning w-100 fw-bold text-dark py-2"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              {language === "SV" ? "Loggar in..." : "Signing In..."}
            </>
          ) : (
            t.signin
          )}
        </button>
      </form>

      <div className="text-center mt-4">
        <p className="small text-muted mb-0">
          {t.noAccount}{" "}
          <Link href="/signup" className="text-warning fw-bold">
            {t.signup}
          </Link>
        </p>
      </div>
    </div>
  );
}
