/**
 * Skeleton — loading placeholder shaped like the content.
 *
 * Placeholders match the shape of what is coming so the layout does not jump
 * when data lands. Shimmer stills under reduce-motion; the aria label
 * announces loading once instead of reading every grey bar.
 */
/** Skeleton loading placeholder: shimmering bars while content loads.
 *  Decorative only — pair with a visually hidden "Loading" status. */
export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="cs-skeleton" aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
