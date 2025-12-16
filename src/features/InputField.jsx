// /src/features/InputField.jsx
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputField = ({
  icon,
  type = "text",
  name,
  placeholder,
  register,
  error,
  showPassword,
  togglePassword,
  isPassword = false,
}) => {
  return (
    <div className="mb-3">
      <div className="input-group">
        <span className="input-group-text">{icon}</span>
        <input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          className={`form-control ${error ? "is-invalid" : ""}`}
          {...register(name)}
          onFocus={(e) => (e.target.placeholder = "")}
          onBlur={(e) => (e.target.placeholder = placeholder)}
        />
        {isPassword && (
          <span
            className="input-group-text bg-white border-start-0"
            style={{ cursor: "pointer" }}
            onClick={togglePassword}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        )}
        <div className="invalid-feedback">{error}</div>
      </div>
    </div>
  );
};

export default InputField;
