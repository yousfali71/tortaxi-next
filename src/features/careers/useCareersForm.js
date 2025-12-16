// src/features/careers/useCareersForm.js
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";
import { useSubmitApplication } from "./useSubmitApplication";

const STORAGE_KEY = "tortaxi_careers_form";

/* ---------- SIMPLE VALIDATORS ---------- */

// Normal, easy Swedish personal number validation (no Luhn, no '+')
function isValidPersonalNumber(raw) {
  if (!raw) return false;
  const str = String(raw).trim();
  if (!/^(\d{6}|\d{8})-?\d{4}$/.test(str)) return false;
  const digits = str.replace(/\D/g, "");
  if (!(digits.length === 10 || digits.length === 12)) return false;

  let mm, dd;
  if (digits.length === 12) {
    mm = Number(digits.slice(4, 6));
    dd = Number(digits.slice(6, 8));
  } else {
    mm = Number(digits.slice(2, 4));
    dd = Number(digits.slice(4, 6));
  }
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;
  return true;
}

function isValidSwedishPhone(raw) {
  if (!raw) return false;
  const str = String(raw).trim();
  if (!/^\+?[0-9\s-]+$/.test(str)) return false;
  const digitsCount = (str.match(/\d/g) || []).length;
  if (digitsCount < 8 || digitsCount > 15) return false;
  if (str.startsWith("+") && !str.startsWith("+46")) return false;
  return true;
}

export function useCareersForm({ debug = false, endpoint } = {}) {
  const { language } = useLanguage();
  const t = texts?.[language] || texts.EN;
  const isSV = language === "SV";

  // Load initial state from localStorage
  const getInitialForm = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse saved form data:", e);
        }
      }
    }
    return {
      fullName: "",
      personalNumber: "",
      phone: "",
      email: "",
      address: "",
      hasSwedishLicense: "",
      hasTFL: "",
      hasExperience: "",
      yearsExperience: "",
      fullTime: "",
      nightsWeekends: "",
      startDate: "",
      swedishLevel: "",
      englishLevel: "",
      otherLanguages: "",
    };
  };

  const [form, setForm] = useState(getInitialForm);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  useEffect(() => {
    if (form.hasExperience !== "yes" && form.yearsExperience !== "") {
      setForm((f) => ({ ...f, yearsExperience: "" }));
    }
  }, [form.hasExperience, form.yearsExperience]);

  const req = t.fieldRequired || (isSV ? "Obligatoriskt" : "Required");

  const validateField = useCallback(
    (name, val, f) => {
      switch (name) {
        case "fullName":
        case "address":
          return val?.trim() ? "" : req;

        case "personalNumber": {
          const v = (val || "").trim();
          if (!v) return req;
          const digits = v.replace(/\D/g, "");
          if (digits.length < 10) return "";
          return isValidPersonalNumber(v)
            ? ""
            : t.invalidPersonalNumber ||
                (isSV
                  ? "Ogiltigt personnummer. Använd YYMMDD-XXXX eller YYYYMMDD-XXXX."
                  : "Invalid Swedish ID. Use YYMMDD-XXXX or YYYYMMDD-XXXX.");
        }

        case "phone":
          if (!val?.trim()) return req;
          return isValidSwedishPhone(val)
            ? ""
            : t.invalidPhone ||
                (isSV ? "Ogiltigt telefonnummer." : "Invalid phone number.");

        case "email":
          if (!val?.trim()) return req;
          return /^\S+@\S+\.\S+$/.test(val)
            ? ""
            : t.invalidEmail || (isSV ? "Ogiltig e-post" : "Invalid email");

        case "hasSwedishLicense":
        case "hasTFL":
        case "hasExperience":
        case "fullTime":
        case "nightsWeekends":
          return val ? "" : req;

        case "yearsExperience":
          if (f.hasExperience !== "yes") return "";
          if (val === "" || val === null) return req;
          if (Number(val) < 0) return isSV ? "Måste vara ≥ 0" : "Must be ≥ 0";
          return "";

        case "startDate":
          return val ? "" : req;

        case "swedishLevel":
        case "englishLevel":
          return val ? "" : req;

        case "otherLanguages": {
          const v = (val || "").trim();
          return v
            ? ""
            : t.otherLangsRequired ||
                (isSV
                  ? "Obligatoriskt. Om inga, skriv “None”."
                  : "Required. If none, write “None”.");
        }

        default:
          return "";
      }
    },
    [req, t, isSV]
  );

  const validateAll = useCallback(
    (f) => {
      const obj = {};
      Object.keys(f).forEach((k) => (obj[k] = validateField(k, f[k], f)));
      return obj;
    },
    [validateField]
  );

  const onFieldChange = useCallback(
    (name, value) => {
      setForm((prev) => ({ ...prev, [name]: value }));
      if (touched[name] || submittedOnce) {
        setErrors((prev) => ({
          ...prev,
          [name]: validateField(name, value, { ...form, [name]: value }),
        }));
      }
    },
    [touched, submittedOnce, validateField, form]
  );

  const onFieldBlur = useCallback(
    (name) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, form[name], form),
      }));
    },
    [validateField, form]
  );

  const showErr = useCallback(
    (name) => (submittedOnce || touched[name]) && errors[name],
    [submittedOnce, touched, errors]
  );

  const { submit, loading } = useSubmitApplication();

  const onSubmit = useCallback(async () => {
    setSubmittedOnce(true);
    const all = validateAll(form);
    setErrors(all);
    const hasErrors = Object.values(all).some(Boolean);
    if (hasErrors) {
      toast.error(
        isSV
          ? "Vänligen fyll i alla fält korrekt."
          : "Please complete all fields correctly."
      );
      return false;
    }
    await submit(form, { debug, endpoint }); // pass endpoint through
    toast.success(
      t.careersOk ||
        (isSV ? "Tack! Ansökan skickad." : "Thanks! Application submitted.")
    );
    setTouched({});
    setSubmittedOnce(false);
    setErrors({});
    setForm({
      fullName: "",
      personalNumber: "",
      phone: "",
      email: "",
      address: "",
      hasSwedishLicense: "",
      hasTFL: "",
      hasExperience: "",
      yearsExperience: "",
      fullTime: "",
      nightsWeekends: "",
      startDate: "",
      swedishLevel: "",
      englishLevel: "",
      otherLanguages: "",
    });
    return true;
  }, [form, validateAll, submit, debug, endpoint, t, isSV]);

  return {
    t,
    language,
    isSV,
    form,
    onFieldChange,
    onFieldBlur,
    showErr,
    errors,
    onSubmit,
    loading,
  };
}
