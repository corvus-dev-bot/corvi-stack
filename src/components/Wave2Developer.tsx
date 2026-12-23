/**
 * Developer-facing patterns.
 *
 * Variant matrix, shortcut overlay and recipe frame — tools for reviewing
 * the catalogue itself. They ship in the template because reviewing is part
 * of building, and these make review faster on a phone.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { Toggle } from "./Toggle";

/**
 * Every variant and state on one grid, so drift is visible.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function VariantMatrix() {
  const [on, setOn] = useState(true);
  return (
    <div className="cs-variant-matrix" aria-label="Variant matrix">
      <Button>Solid</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="ghost">Ghost</Button>
      <Button disabled>Disabled</Button>
      <Toggle label="Matrix toggle on" checked={on} onChange={setOn} />
      <Toggle label="Matrix toggle off" checked={!on} onChange={(v) => setOn(!v)} />
    </div>
  );
}

/**
 * Keyboard shortcut list; opens with ? and closes with Esc.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ShortcutOverlay({
  shortcuts,
}: {
  shortcuts: readonly { keys: string; action: string }[];
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key === "?" && !/INPUT|TEXTAREA|SELECT/.test(target.tagName))
        setOpen(true);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Keyboard shortcuts
      </Button>
      {open ? (
        <Dialog title="Keyboard shortcuts" onClose={() => setOpen(false)}>
          <dl className="cs-key-value">
            {shortcuts.map((shortcut) => (
              <div key={shortcut.keys}>
                <dt>
                  <kbd>{shortcut.keys}</kbd>
                </dt>
                <dd>{shortcut.action}</dd>
              </div>
            ))}
          </dl>
        </Dialog>
      ) : null}
    </>
  );
}

/**
 * Wrapper kept for recipe composition in docs.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function RecipeFrame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="cs-recipe" aria-label={title}>
      <h4>{title}</h4>
      {children}
    </section>
  );
}
