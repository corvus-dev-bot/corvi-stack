/**
 * Progress — determinate completion bar.
 *
 * Use when real progress is known (uploads, checklists). For unknown waits
 * use Spinner or Skeleton instead; a fake percentage teaches users to
 * distrust every bar in the app.
 */
/**
 * Progress bar; value is clamped to 0–100.
 *
 * Props: label, value. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Progress({ label, value }: { label: string; value: number }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className="cs-progress"
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div style={{ width: `${clamped}%` }} />
    </div>
  );
}
