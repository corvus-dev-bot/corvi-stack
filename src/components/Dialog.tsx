/**
 * Dialog — modal sheet with drag-to-close on mobile.
 *
 * On phones there is deliberately no close button: drag down or tap the
 * backdrop, matching native sheets. Desktop keeps explicit buttons, and
 * Escape plus a focus trap keep keyboard and screen-reader users safe.
 */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";

/** Modal dialog: bottom sheet on phones, centred card on wider screens.
 *  Focus is trapped inside while open and returned to the opener on close. */
export function Dialog({
  title,
  children,
  onClose,
  hideDone = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  hideDone?: boolean;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // Mobile sheet drag: pull down past the threshold to close, else spring back.
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<number | null>(null);
  const titleId = useId();
  // Latest onClose in a ref so parent re-renders never re-run the trap.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          "button, [href], input, select, textarea, [contenteditable], [tabindex]:not([tabindex='-1'])",
        ) ?? [],
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      // Focus outside the dialog (e.g. after clicking the heading): pull it back in.
      if (!dialog?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, []);

  return (
    <div className="cs-dialog-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="cs-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        style={{
          transform: dragY > 0 ? `translateY(${dragY}px)` : undefined,
          transition: !dragging
            ? "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
        }}
      >
        <div
          className="cs-dialog-handle"
          aria-hidden="true"
          onPointerDown={(event) => {
            dragStart.current = event.clientY;
            setDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (dragStart.current !== null)
              setDragY(Math.max(0, event.clientY - dragStart.current));
          }}
          onPointerCancel={() => {
            dragStart.current = null;
            setDragging(false);
            setDragY(0);
          }}
          onPointerUp={() => {
            if (dragY > 90) onClose();
            dragStart.current = null;
            setDragging(false);
            setDragY(0);
          }}
        />
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="cs-sr-only" onClick={onClose}>
          Close dialog
        </button>
        <div className="muted">{children}</div>
        {hideDone ? null : (
          <div className="row cs-dialog-done" style={{ marginTop: 16 }}>
            <Button onClick={onClose}>Done</Button>
          </div>
        )}
      </div>
    </div>
  );
}
