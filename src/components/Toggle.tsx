/**
 * Toggle — wide Forma-style switch.
 *
 * A 60px track with 28px thumb travel inside a 44px-tall target: wide enough
 * to read as a switch at a glance, tall enough to tap without aiming.
 * State is never colour alone — thumb position carries the meaning too.
 */
/**
 * Accessible switch with a 44px touch target.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      className="cs-toggle"
      onClick={() => onChange(!checked)}
    />
  );
}
