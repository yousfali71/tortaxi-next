// src/features/careers/CareersForm.jsx
import React, { useState, useEffect } from "react";
import { useCareersForm } from "./useCareersForm";
import FormSection from "./FormSection";
import SegmentedYN from "./SegmentedYN";
import SmartInput from "../../components/SmartInput";

const STORAGE_KEY = "tortaxi_careers_form";
const STEP_KEY = "tortaxi_careers_step";

export default function CareersForm({ debug = false, endpoint }) {
  const {
    t,
    isSV,
    form,
    onFieldChange,
    onFieldBlur,
    showErr,
    errors,
    onSubmit,
    loading,
  } = useCareersForm({ debug, endpoint });

  // Multi-step state with localStorage persistence
  const [currentStep, setCurrentStep] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STEP_KEY);
      return saved ? parseInt(saved, 10) : 1;
    }
    return 1;
  });
  const totalSteps = 4;

  // Check if form was restored from localStorage
  const [hasRestoredData, setHasRestoredData] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && currentStep > 1) {
        setHasRestoredData(true);
        // Hide notification after 5 seconds
        setTimeout(() => setHasRestoredData(false), 5000);
      }
    }
  }, []);

  // Save form data to localStorage whenever form changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    }
  }, [form]);

  // Save current step to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STEP_KEY, currentStep.toString());
    }
  }, [currentStep]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit();
    // Clear localStorage on successful submission
    if (success && typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STEP_KEY);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const canGoNext = () => {
    // Validate current step before allowing next
    switch (currentStep) {
      case 1: // Personal info
        return (
          form.fullName &&
          form.personalNumber &&
          form.phone &&
          form.email &&
          form.address &&
          !errors.fullName &&
          !errors.personalNumber &&
          !errors.phone &&
          !errors.email &&
          !errors.address
        );
      case 2: // Licenses
        return form.hasSwedishLicense && form.hasTFL && form.hasExperience;
      case 3: // Availability
        return form.fullTime && form.nightsWeekends && form.startDate;
      case 4: // Languages
        return form.swedishLevel && form.englishLevel && form.otherLanguages;
      default:
        return false;
    }
  };

  return (
    <>
      <h2 className="form-title">{t.careersFormTitle}</h2>

      {/* Restored data notification */}
      {hasRestoredData && (
        <div className="form-restored-notice">
          <span className="restore-icon">💾</span>
          <span className="restore-text">
            {isSV
              ? "Din tidigare data har återställts"
              : "Your previous data has been restored"}
          </span>
        </div>
      )}

      {/* Progress indicator */}
      <div className="career-progress">
        <div className="progress-steps">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`progress-step ${
                step === currentStep ? "active" : ""
              } ${step < currentStep ? "completed" : ""}`}
            >
              <div className="step-circle">{step}</div>
              <div className="step-label">
                {step === 1 && t.careersSectionPersonal}
                {step === 2 && t.careersSectionLicense}
                {step === 3 && t.careersSectionAvail}
                {step === 4 && t.careersSectionLang}
              </div>
            </div>
          ))}
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <form className="career-form" onSubmit={handleSubmit} noValidate>
        {/* Step 1 — Personal */}
        {currentStep === 1 && (
          <FormSection index={1} title={t.careersSectionPersonal}>
            <div className="field-grid">
              <SmartInput
                label={t.careersFullName}
                name="fullName"
                value={form.fullName}
                onChange={(v) => onFieldChange("fullName", v)}
                onBlur={() => onFieldBlur("fullName")}
                required
                placeholder={t.careersPHFullName}
                error={showErr("fullName") ? errors.fullName : ""}
                autoComplete="name"
              />

              <SmartInput
                label={t.careersPersonalNumber}
                name="personalNumber"
                value={form.personalNumber}
                onChange={(v) => onFieldChange("personalNumber", v)}
                onBlur={() => onFieldBlur("personalNumber")}
                required
                variant="pnr"
                placeholder={t.careersPHPnr}
                help={t.careersPersonalNumberHelp}
                error={showErr("personalNumber") ? errors.personalNumber : ""}
              />

              <SmartInput
                label={t.careersPhone}
                name="phone"
                value={form.phone}
                onChange={(v) => onFieldChange("phone", v)}
                onBlur={() => onFieldBlur("phone")}
                required
                variant="phone"
                placeholder={t.careersPHPhone}
                help={t.careersPhoneHelp}
                error={showErr("phone") ? errors.phone : ""}
                autoComplete="tel"
              />

              <SmartInput
                label={t.careersEmail}
                name="email"
                type="email"
                value={form.email}
                onChange={(v) => onFieldChange("email", v)}
                onBlur={() => onFieldBlur("email")}
                required
                placeholder={t.careersPHEmail}
                error={showErr("email") ? errors.email : ""}
                autoComplete="email"
              />

              <SmartInput
                className="field-span2"
                label={t.careersAddress}
                name="address"
                value={form.address}
                onChange={(v) => onFieldChange("address", v)}
                onBlur={() => onFieldBlur("address")}
                required
                placeholder={t.careersPHAddress}
                error={showErr("address") ? errors.address : ""}
                autoComplete="street-address"
              />
            </div>
          </FormSection>
        )}

        {/* Step 2 — Licenses */}
        {currentStep === 2 && (
          <FormSection index={2} title={t.careersSectionLicense}>
            <div className="yn-grid">
              <div className="field">
                <label className="q">{t.careersHasSwedishLicense} *</label>
                <SegmentedYN
                  name="hasSwedishLicense"
                  value={form.hasSwedishLicense}
                  onChange={(e) =>
                    onFieldChange("hasSwedishLicense", e.target.value)
                  }
                  yes={t.careersYes}
                  no={t.careersNo}
                  invalid={!!showErr("hasSwedishLicense")}
                />
                {showErr("hasSwedishLicense") && (
                  <span className="err-text">{errors.hasSwedishLicense}</span>
                )}
              </div>

              <div className="field">
                <label className="q">{t.careersHasTFL} *</label>
                <SegmentedYN
                  name="hasTFL"
                  value={form.hasTFL}
                  onChange={(e) => onFieldChange("hasTFL", e.target.value)}
                  yes={t.careersYes}
                  no={t.careersNo}
                  invalid={!!showErr("hasTFL")}
                />
                {showErr("hasTFL") && (
                  <span className="err-text">{errors.hasTFL}</span>
                )}
              </div>

              <div className="field">
                <label className="q">{t.careersHasExperience} *</label>
                <SegmentedYN
                  name="hasExperience"
                  value={form.hasExperience}
                  onChange={(e) =>
                    onFieldChange("hasExperience", e.target.value)
                  }
                  yes={t.careersYes}
                  no={t.careersNo}
                  invalid={!!showErr("hasExperience")}
                />
                {showErr("hasExperience") && (
                  <span className="err-text">{errors.hasExperience}</span>
                )}
              </div>

              <SmartInput
                label={t.careersYears}
                name="yearsExperience"
                type="number"
                value={form.yearsExperience}
                onChange={(v) => onFieldChange("yearsExperience", v)}
                onBlur={() => onFieldBlur("yearsExperience")}
                placeholder={t.careersPHYears}
                min={0}
                max={50}
                disabled={form.hasExperience !== "yes"}
                error={showErr("yearsExperience") ? errors.yearsExperience : ""}
              />
            </div>
          </FormSection>
        )}

        {/* Step 3 — Availability */}
        {currentStep === 3 && (
          <FormSection index={3} title={t.careersSectionAvail}>
            <div className="yn-grid">
              <div className="field">
                <label className="q">{t.careersFullTime} *</label>
                <SegmentedYN
                  name="fullTime"
                  value={form.fullTime}
                  onChange={(e) => onFieldChange("fullTime", e.target.value)}
                  yes={t.careersYes}
                  no={t.careersNo}
                  invalid={!!showErr("fullTime")}
                />
                {showErr("fullTime") && (
                  <span className="err-text">{errors.fullTime}</span>
                )}
              </div>

              <div className="field">
                <label className="q">{t.careersNights} *</label>
                <SegmentedYN
                  name="nightsWeekends"
                  value={form.nightsWeekends}
                  onChange={(e) =>
                    onFieldChange("nightsWeekends", e.target.value)
                  }
                  yes={t.careersYes}
                  no={t.careersNo}
                  invalid={!!showErr("nightsWeekends")}
                />
                {showErr("nightsWeekends") && (
                  <span className="err-text">{errors.nightsWeekends}</span>
                )}
              </div>

              <SmartInput
                label={t.careersStartWhen}
                name="startDate"
                type="date"
                value={form.startDate}
                onChange={(v) => onFieldChange("startDate", v)}
                onBlur={() => onFieldBlur("startDate")}
                required
                error={showErr("startDate") ? errors.startDate : ""}
              />
            </div>
          </FormSection>
        )}

        {/* Step 4 — Languages */}
        {currentStep === 4 && (
          <FormSection index={4} title={t.careersSectionLang}>
            <div className="field-grid">
              <SmartInput
                as="select"
                label={t.careersSwedish}
                name="swedishLevel"
                value={form.swedishLevel}
                onChange={(v) => onFieldChange("swedishLevel", v)}
                onBlur={() => onFieldBlur("swedishLevel")}
                required
                error={showErr("swedishLevel") ? errors.swedishLevel : ""}
                options={[
                  { value: "", label: t.careersLevelPlaceholder },
                  { value: "fluent", label: t.careersLevelFluent },
                  { value: "good", label: t.careersLevelGood },
                  { value: "basic", label: t.careersLevelBasic },
                ]}
              />

              <SmartInput
                as="select"
                label={t.careersEnglish}
                name="englishLevel"
                value={form.englishLevel}
                onChange={(v) => onFieldChange("englishLevel", v)}
                onBlur={() => onFieldBlur("englishLevel")}
                required
                error={showErr("englishLevel") ? errors.englishLevel : ""}
                options={[
                  { value: "", label: t.careersLevelPlaceholder },
                  { value: "fluent", label: t.careersLevelFluent },
                  { value: "good", label: t.careersLevelGood },
                  { value: "basic", label: t.careersLevelBasic },
                ]}
              />

              <SmartInput
                className="field-span2"
                label={t.careersOtherLangs}
                name="otherLanguages"
                value={form.otherLanguages}
                onChange={(v) => onFieldChange("otherLanguages", v)}
                onBlur={() => onFieldBlur("otherLanguages")}
                required
                placeholder={t.careersPHOtherLangs}
                help={t.careersOtherLangsHelp}
                error={showErr("otherLanguages") ? errors.otherLanguages : ""}
              />
            </div>
          </FormSection>
        )}

        {/* Navigation Buttons */}
        <div className="form-navigation">
          {currentStep > 1 && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handlePrev}
            >
              ← {isSV ? "Tillbaka" : "Previous"}
            </button>
          )}

          {currentStep < totalSteps && (
            <button
              type="button"
              className="btn-primary"
              onClick={handleNext}
              disabled={!canGoNext()}
            >
              {isSV ? "Nästa" : "Next"} →
            </button>
          )}

          {currentStep === totalSteps && (
            <button
              className="btn-primary"
              type="submit"
              disabled={loading || !canGoNext()}
              aria-busy={loading}
            >
              {loading ? t.careersSending : t.careersSubmit}
            </button>
          )}
        </div>
      </form>
    </>
  );
}
