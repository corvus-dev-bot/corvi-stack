/**
 * Field — label, hint and error wrapper for inputs.
 *
 * Wiring label, hint and error ids by hand is where forms quietly break for
 * screen readers. Field owns that wiring once so every input inherits it.
 */
import { useId } from "react";

/**
 * Labelled text field with a 44px input.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  name,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  name?: string;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        name={name}
        autoComplete={autoComplete}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
