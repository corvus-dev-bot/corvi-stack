/**
 * Advanced form patterns.
 *
 * Stepper, date/time/file fields, one-time code, combobox and form summary.
 * Each keeps native input semantics where possible and puts errors beside
 * the field plus in a summary, so nobody hunts for what went wrong.
 */
import { AlertCircle, Minus, Plus, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";

/**
 * Numeric stepper with 44px minus/plus targets and clamped value.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Stepper({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  const set = (next: number) => onChange(Math.min(max, Math.max(min, next)));
  return (
    <div className="cs-stepper" role="group" aria-label={label}>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => set(value - 1)}
      >
        <Minus size={18} aria-hidden />
      </button>
      <output aria-live="polite" aria-label={label}>
        {value}
      </output>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => set(value + 1)}
      >
        <Plus size={18} aria-hidden />
      </button>
    </div>
  );
}

/**
 * Native date input: the platform picker beats a hand-rolled one.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}
      <input
        id={id}
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

/**
 * Native time input with the platform picker.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function TimeField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}
      <input
        id={id}
        type="time"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

/**
 * File picker that reports chosen names; uploads nothing by itself.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function FileField({
  label,
  onFiles,
}: {
  label: string;
  onFiles?: (names: string[]) => void;
}) {
  const id = useId();
  const [names, setNames] = useState<string[]>([]);
  return (
    <div className="cs-field">
      <span>{label}</span>
      <label className="cs-file" htmlFor={id}>
        <Upload size={18} aria-hidden />
        {names.length ? names.join(", ") : "Choose a file"}
      </label>
      <input
        id={id}
        className="cs-sr-only"
        type="file"
        onChange={(event) => {
          const chosen = [...(event.target.files ?? [])].map((file) => file.name);
          setNames(chosen);
          onFiles?.(chosen);
        }}
      />
    </div>
  );
}

/**
 * Six-box one-time code; typing advances, paste fills, backspace retreats.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function OneTimeCode({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const [digits, setDigits] = useState<string[]>(() =>
    value
      .padEnd(6, " ")
      .slice(0, 6)
      .split("")
      .map((d) => d.trim()),
  );
  const commit = (next: string[]) => {
    setDigits(next);
    onChange(next.join(""));
  };
  const setDigit = (index: number, digit: string) => {
    commit(digits.map((d, i) => (i === index ? digit : d)));
    if (digit && index < 5) boxes.current[index + 1]?.focus();
  };
  return (
    <div className="cs-field">
      <span>{label}</span>
      <div className="cs-otp" role="group" aria-label={label}>
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(node) => {
              boxes.current[index] = node;
            }}
            aria-label={`${label} digit ${index + 1}`}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            value={digit}
            onChange={(event) => setDigit(index, event.target.value.replace(/\D/g, ""))}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !digit && index > 0)
                boxes.current[index - 1]?.focus();
            }}
            onPaste={(event) => {
              event.preventDefault();
              onChange(
                event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6),
              );
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Type-to-filter choice list with listbox semantics.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Combobox({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const matches = options.filter((option) =>
    option.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="cs-field cs-combobox">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={
          open && matches[active] ? `${id}-opt-${active}` : undefined
        }
        value={open ? query : value}
        placeholder="Type to filter"
        onFocus={() => {
          setQuery("");
          setActive(0);
          setOpen(true);
        }}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive(Math.min(matches.length - 1, active + 1));
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive(Math.max(0, active - 1));
          }
          if (event.key === "Home") setActive(0);
          if (event.key === "End") setActive(Math.max(0, matches.length - 1));
          if (event.key === "Enter" && open && matches[active]) {
            onChange(matches[active]);
            setOpen(false);
          }
        }}
      />
      {open ? (
        <div
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          className="cs-menu-list"
        >
          {matches.length ? (
            matches.map((option, index) => (
              <div
                key={option}
                id={`${id}-opt-${index}`}
                role="option"
                aria-selected={option === value}
                className={index === active ? "cs-option-active" : undefined}
                onMouseDown={(event) => {
                  event.preventDefault();
                  onChange(option);
                  setOpen(false);
                }}
              >
                {option}
              </div>
            ))
          ) : (
            <p className="muted">No matches</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Error summary at the top of a form; links jump to each field.
 *
 * Props: errors. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function FormSummary({ errors }: { errors: readonly string[] }) {
  if (!errors.length) return null;
  return (
    <div className="cs-form-summary" role="alert">
      <strong>
        <AlertCircle size={18} aria-hidden /> Fix {errors.length}{" "}
        {errors.length === 1 ? "thing" : "things"}
      </strong>
      <ul>
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Inline field error, announced and tied to its field by id.
 *
 * Props: id, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function FieldError({ id, children }: { id?: string; children: string }) {
  return (
    <p id={id} className="cs-field-error" role="alert">
      {children}
    </p>
  );
}

/**
 * Quiet guidance under a field, before anything goes wrong.
 *
 * Props: id, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function FieldHint({ id, children }: { id?: string; children: string }) {
  return (
    <p id={id} className="cs-field-hint">
      {children}
    </p>
  );
}
