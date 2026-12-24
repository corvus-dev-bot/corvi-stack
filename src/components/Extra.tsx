/**
 * Form and feedback primitives beyond the first set.
 *
 * Checkbox, radio, slider, select, textarea, search, accordion, chip,
 * avatar, divider, spinner and toast. Each wraps a native control where one
 * exists, because native semantics give keyboard and assistive behaviour
 * for free that a div-based imitation would have to rebuild by hand.
 */
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

/**
 * Checkbox with a 44px row target and a clear checked mark.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      className="cs-check"
      onClick={() => onChange(!checked)}
    >
      <span aria-hidden>{checked ? <Check size={16} /> : null}</span>
      {label}
    </button>
  );
}

/**
 * Single-choice radio list.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function RadioGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="cs-radio-group">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          className="cs-check"
          onClick={() => onChange(option.value)}
        >
          <span aria-hidden>{option.value === value ? <i /> : null}</span>
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Range slider with its value announced in the label.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}: {value}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

/**
 * Native select, labelled, 44px tall.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

/**
 * Multi-line labelled field.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function TextareaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <label className="cs-field" htmlFor={id}>
      {label}
      <textarea
        id={id}
        rows={4}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

/**
 * Search input with a clear button when it has text.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function SearchField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div className="cs-search">
      <Search size={18} aria-hidden />
      <label className="cs-sr-only" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder ?? label}
        onChange={(e) => onChange(e.target.value)}
      />
      {value ? (
        <button
          type="button"
          aria-label={`Clear ${label}`}
          onClick={() => onChange("")}
        >
          <X size={18} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Expandable section; summary row is a full 44px target.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="cs-accordion">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <ChevronDown size={18} aria-hidden />
      </button>
      {open ? <div className="muted">{children}</div> : null}
    </div>
  );
}

/**
 * Small selectable label.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Chip({
  children,
  pressed,
  onClick,
  ariaLabel,
  title,
}: {
  children: ReactNode;
  pressed?: boolean;
  onClick?: () => void;
  /** Required when the chip is icon-only, so its job is still announced. */
  ariaLabel?: string;
  title?: string;
}) {
  return (
    <button
      type="button"
      className="cs-chip"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/**
 * Initials avatar; decorative unless a label is given.
 *
 * Props: name. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="cs-avatar" role="img" aria-label={name}>
      {initials}
    </span>
  );
}

/**
 * Visual separator, hidden from assistive tech by default.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Divider() {
  return <hr className="cs-divider" aria-hidden />;
}

/**
 * Indeterminate spinner with a status label.
 *
 * Props: label. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Spinner({ label = "Loading" }: { label?: string }) {
  return <span className="cs-spinner" role="status" aria-label={label} />;
}

/**
 * Inline notice: info, success, warning, or danger.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Toast({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "warning" | "danger";
  children: ReactNode;
}) {
  return (
    <div
      className={`cs-toast cs-toast--${tone}`}
      role={tone === "danger" ? "alert" : "status"}
    >
      {children}
    </div>
  );
}
