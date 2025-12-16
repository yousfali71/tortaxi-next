// src/features/careers/useSubmitApplication.js
import { useCallback, useState } from "react";

/** backend expects "1"/"0" for yes/no */
const to01 = (v) => (v === "yes" || v === true ? "1" : "0");

/* ---------- normalizers to match backend examples ---------- */
function normalizePnr(raw) {
  // digits only
  return String(raw || "").replace(/\D/g, "");
}
function normalizePhone(raw) {
  // digits only; convert +46xxxxxxxxx -> 0xxxxxxxxx (local)
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("46")) digits = "0" + digits.slice(2);
  return digits;
}
function dateToSlashes(raw) {
  // "YYYY-MM-DD" -> "YYYY/MM/DD"
  return String(raw || "").replace(/-/g, "/");
}

/** Map UI form -> plain API object (easy to log) */
function toApiObject(form) {
  const other = (form.otherLanguages || "").trim();
  return {
    full_name: (form.fullName || "").trim(),
    personal_number: normalizePnr(form.personalNumber),
    phone_number: normalizePhone(form.phone),
    email: (form.email || "").trim(),
    address: (form.address || "").trim(),

    have_license: to01(form.hasSwedishLicense),
    have_TFL: to01(form.hasTFL),
    have_experience_taxi: to01(form.hasExperience),
    can_you_work_full_name: to01(form.fullTime),
    can_you_work_nights_weekends: to01(form.nightsWeekends),

    how_many_years_experience: form.yearsExperience
      ? String(form.yearsExperience)
      : "0",
    data_start: dateToSlashes(form.startDate),

    swedish: form.swedishLevel || "",
    english: form.englishLevel || "",
    other_languages: other || "none", // REQUIRED by backend
  };
}

/** Convert plain API object -> FormData */
function toFormData(apiObj) {
  const fd = new FormData();
  Object.entries(apiObj).forEach(([k, v]) => fd.append(k, v ?? ""));
  return fd;
}

/**
 * Usage:
 * const { submit, loading } = useSubmitApplication();
 * await submit(form, { debug: true });
 * await submit(form, { endpoint: "https://tortaxi.se/api/applictions" }); // optional override
 * await submit(form, { credentials: "include" }); // only if server allows credentials CORS
 */
export function useSubmitApplication() {
  const [loading, setLoading] = useState(false);
  const [lastStatus, setLastStatus] = useState(null);
  const [error, setError] = useState(null);

  const submit = useCallback(async (form, opts = {}) => {
    setLoading(true);
    setError(null);
    setLastStatus(null);

    const apiObj = toApiObject(form);
    const fd = toFormData(apiObj);

    // Resolve endpoint
    const base = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(
      /\/+$/,
      ""
    );
    const defaultUrl = base ? `${base}/api/applictions` : "/api/applictions";
    const url = opts.endpoint || defaultUrl;

    // Credentials default to "omit" to avoid CORS issue with '*'
    const credentials =
      opts.credentials ??
      (process.env.NEXT_PUBLIC_API_USE_CREDENTIALS === "true"
        ? "include"
        : "omit");

    // Debug logs
    if (opts.debug) {
      /* eslint-disable no-console */
      console.log("[Careers] POST", url);
      console.log("[Careers] API payload:", apiObj);
      console.log("[Careers] FormData entries:");
      for (const [k, v] of fd.entries()) console.log("  ", k, "=", v);
      /* eslint-enable no-console */
    }

    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        body: fd, // don't set Content-Type for FormData
        credentials, // "omit" by default
        mode: "cors",
      });
    } catch (networkErr) {
      setLoading(false);
      setError(networkErr);
      throw networkErr;
    }

    setLastStatus(res.status);

    const text = await res.text(); // backend may return empty body
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {}
    }

    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      err.data = data || text || null;
      setError(err);
      setLoading(false);
      throw err;
    }

    setLoading(false);
    return data; // may be null if no body
  }, []);

  return { submit, loading, error, lastStatus };
}

export { toApiObject };
