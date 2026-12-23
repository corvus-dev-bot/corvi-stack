import { useId } from "react";

/** Labelled text field with a 44px input. */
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
