/**
 * Progress — determinate completion bar.
 *
 * Use when real progress is known (uploads, checklists). For unknown waits
 * use Spinner or Skeleton instead; a fake percentage teaches users to
 * distrust every bar in the app.
 *
 * The label and value are always visible above the bar: an unlabelled
 * empty bar at 0% reads as a stray divider, not as progress.
 */

/**
 * Progress bar; value is clamped to 0–100.
 *
 * Props:
 * - label: what is progressing, shown above the bar and announced.
 * - value: percentage complete, 0–100.
 * - detail: optional human count ("0 of 25 learned") shown instead of the
 *   percentage when a count means more than a percent.
 */
export function Progress({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail?: string;
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className="cs-progress-wrap">
      <div className="cs-progress-meta" aria-hidden>
        <span>{label}</span>
        <span>{detail ?? `${clamped}%`}</span>
      </div>
      <div
        className="cs-progress"
        role="progressbar"
        aria-label={detail ? `${label}: ${detail}` : label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
