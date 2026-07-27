import { forwardRef } from "react";

export const AuthInput = forwardRef(function AuthInput(
  { label, icon, error, ...inputProps },
  ref,
) {
  return (
    <div className="auth-field">
      {label && <label className="auth-field-label">{label}</label>}
      <div className="auth-input-wrap">
        {icon}
        <input ref={ref} className="auth-input" {...inputProps} />
      </div>
      {error && <span className="auth-field-error">{error}</span>}
    </div>
  );
});
