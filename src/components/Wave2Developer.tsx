import { useEffect, useState, type ReactNode } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { Toggle } from "./Toggle";

/** Every variant and state on one grid, so drift is visible. */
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

/** Keyboard shortcut list; opens with ? and closes with Esc. */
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

/** Wrapper kept for recipe composition in docs. */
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
