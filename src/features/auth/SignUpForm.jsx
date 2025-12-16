"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import InputField from "../InputField";
import useRegister from "../../hooks/useRegister";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

const signupSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function SignUpForm() {
  const { language } = useLanguage();
  const t = texts[language] || texts["EN"];
  const { handleRegister, errorMsg, setErrorMsg } = useRegister();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    setErrorMsg("");
    await handleRegister(data);
  };

  return (
    <div className="w-100">
      <h3 className="text-center mb-4 fw-bold">{t.signupTitle}</h3>

      {errorMsg && (
        <div className="alert alert-danger py-2 small" role="alert">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          icon={<FaUser />}
          type="text"
          name="name"
          placeholder={t.name}
          register={register}
          error={errors.name?.message}
        />

        <InputField
          icon={<FaEnvelope />}
          type="email"
          name="email"
          placeholder={t.email}
          register={register}
          error={errors.email?.message}
        />

        <InputField
          icon={<FaPhone />}
          type="tel"
          name="phone"
          placeholder={t.phone}
          register={register}
          error={errors.phone?.message}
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

        <InputField
          icon={<FaLock />}
          type="password"
          name="confirmPassword"
          placeholder={t.confirmPassword}
          register={register}
          error={errors.confirmPassword?.message}
          isPassword={true}
          showPassword={showConfirmPassword}
          togglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
        />

        <button
          type="submit"
          className="btn btn-warning w-100 fw-bold text-dark py-2 mt-3"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              {language === "SV" ? "Registrerar..." : "Signing Up..."}
            </>
          ) : (
            t.signup
          )}
        </button>
      </form>

      <div className="text-center mt-4">
        <p className="small text-muted mb-0">
          {t.alreadyAccount}{" "}
          <Link href="/signin" className="text-warning fw-bold">
            {t.signin}
          </Link>
        </p>
      </div>
    </div>
  );
}
