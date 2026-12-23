/**
 * Action patterns: groups, floating action, menu button.
 *
 * Patterns built from Button rather than new button styles, so intent and
 * touch targets stay consistent wherever an action appears.
 */
import { ChevronDown, Plus } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Joined actions that belong together; one pressed state at a time.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ButtonGroup({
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
  return (
    <div className="cs-button-group" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/**
 * The one primary create action, floating above content.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function FloatingAction({
  label,
  onClick,
}: {
  label: string;
  onClick?: () => void;
}) {
  return (
    <button type="button" className="cs-fab" onClick={onClick}>
      <Plus size={20} aria-hidden /> {label}
    </button>
  );
}

/**
 * A link that looks like a button, for navigation not mutation.
 *
 * Props: href, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="cs-button cs-button--ghost" href={href}>
      {children}
    </a>
  );
}

/**
 * Button opening a small menu; Esc and outside tap close it.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function MenuButton({
  label,
  items,
  onSelect,
}: {
  label: string;
  items: readonly string[];
  onSelect?: (item: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="cs-menu" ref={wrap}>
      <button
        ref={trigger}
        type="button"
        className="cs-button cs-button--ghost"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
          if (!open) window.setTimeout(() => itemRefs.current[0]?.focus(), 0);
        }}
      >
        {label} <ChevronDown size={16} aria-hidden />
      </button>
      {open ? (
        <div
          className="cs-menu-list"
          role="menu"
          aria-label={label}
          onKeyDown={(event) => {
            const current = itemRefs.current.indexOf(
              document.activeElement as HTMLButtonElement,
            );
            if (event.key === "ArrowDown")
              itemRefs.current[(current + 1) % items.length]?.focus();
            if (event.key === "ArrowUp")
              itemRefs.current[(current - 1 + items.length) % items.length]?.focus();
          }}
        >
          {items.map((item, index) => (
            <button
              key={item}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type="button"
              role="menuitem"
              onClick={() => {
                onSelect?.(item);
                close();
              }}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
