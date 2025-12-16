import React from "react";
import { Controller } from "react-hook-form";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

const DatePassengerField = ({ control, errors }) => {
  const { language } = useLanguage();

  return (
    <>
      <div className="mb-3">
        <label className="form-label">📅 {texts[language].dateTime}</label>
        <Controller
          name="dateTime"
          control={control}
          render={({ field }) => (
            <input
              type="datetime-local"
              className={`form-control ${errors.dateTime ? "is-invalid" : ""}`}
              placeholder="Select pickup date and time..."
              {...field}
            />
          )}
        />
        {errors.dateTime && (
          <div className="text-danger">{errors.dateTime.message}</div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">👥 {texts[language].passengers}</label>
        <Controller
          name="passengers"
          control={control}
          render={({ field }) => (
            <input
              type="number"
              min="1"
              max="6"
              placeholder="How many passengers? (1-6)"
              className={`form-control ${
                errors.passengers ? "is-invalid" : ""
              }`}
              {...field}
            />
          )}
        />
        {errors.passengers && (
          <div className="text-danger">{errors.passengers.message}</div>
        )}
      </div>
    </>
  );
};

export default DatePassengerField;
