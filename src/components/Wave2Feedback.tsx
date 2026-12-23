/**
 * Feedback patterns: banner, tooltip, popover, confirm.
 *
 * Feedback escalates by consequence: banner for ambient news, tooltip for
 * a hint, popover for detail, confirm dialog only when an action cannot
 * be undone. Matching weight to consequence keeps dialogs meaningful.
 */
import { Info, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";

/**
 * Page-level message with an optional dismiss; tone sets urgency.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Banner({
  tone = "info",
  children,
  onDismiss,
}: {
  tone?: "info" | "success" | "warning" | "danger";
  children: ReactNode;
  onDismiss?: () => void;
}) {
  return (
    <div
      className={`cs-banner cs-banner--${tone}`}
      role={tone === "danger" ? "alert" : "status"}
    >
      <Info size={18} aria-hidden />
      <span>{children}</span>
      {onDismiss ? (
        <button type="button" aria-label="Dismiss banner" onClick={onDismiss}>
          <X size={18} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Short label on hover/focus; never holds essential actions.
 *
 * Props: label, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  return (
    <span
      className="cs-tooltip"
      aria-describedby={open ? tipId : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open ? (
        <span role="tooltip" id={tipId}>
          {label}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Small floating panel anchored to its trigger; Esc/outside closes.
 *
 * Props: label, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Popover({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <span className="cs-popover" ref={wrap}>
      <button
        type="button"
        className="cs-button cs-button--ghost"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {label}
      </button>
      {open ? (
        <span
          className="cs-popover-panel"
          role="dialog"
          id={panelId}
          aria-label={label}
        >
          {children}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Destructive-action confirmation: consequence first, cancel is safe.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel = "Delete",
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  body: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <Dialog title={title} onClose={onCancel} hideDone>
      <p className="muted">{body}</p>
      <div className="cs-cluster">
        <Button variant="ghost" onClick={onCancel}>
          Keep it
        </Button>
        <button
          type="button"
          className="cs-button cs-button--danger"
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </Dialog>
  );
}
