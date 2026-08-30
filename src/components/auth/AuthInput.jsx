import { forwardRef, useState } from "react";
import { EyeIcon, EyeOffIcon } from "./Icons";

export const AuthInput = forwardRef(function AuthInput(
  { label, icon, error, id, name, type = "text", ...inputProps },
  ref,
) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id ?? name;
  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;

  return (
    <div className="auth-field">
      {label && (
        <label htmlFor={inputId} className="auth-field-label">
          {label}
        </label>
      )}
      <div className="auth-input-wrap">
        {icon}
        <input
          ref={ref}
          id={inputId}
          name={name}
          type={resolvedType}
          className={`auth-input${isPassword ? " auth-input-with-toggle" : ""}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            className="auth-input-toggle"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            tabIndex={-1}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {error && (
        <span id={`${inputId}-error`} className="auth-field-error">
          {error}
        </span>
      )}
    </div>
  );
});
