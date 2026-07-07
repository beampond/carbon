import React from "react";

export default function Field({ label, value, onChange, suffix, type = "number" }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <div className="field-row">
        <input
          type={type}
          min={type === "number" ? "0" : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
        />
        {suffix && <span className="field-suffix">{suffix}</span>}
      </div>
    </label>
  );
}
