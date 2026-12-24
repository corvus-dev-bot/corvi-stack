/**
 * Card — grouped content surface.
 *
 * One card, one topic. Cards give grouped content a calm boundary without
 * nested boxes; if a card needs a divider inside, it probably wants to be
 * two cards or a list instead.
 */
import type { ReactNode } from "react";

/**
 * Flat hairline surface card (shadows are for floating layers only).
 *
 * Props:
 * - children: the card content; one card, one topic.
 * - className: layout variant, e.g. "cs-card--actions" to pin a
 *   .card-actions row to the bottom edge across a grid row.
 */
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className ? `cs-card ${className}` : "cs-card"}>
      {children}
    </section>
  );
}
