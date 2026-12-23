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
