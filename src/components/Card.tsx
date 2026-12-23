/**
 * Card — grouped content surface.
 *
 * One card, one topic. Cards give grouped content a calm boundary without
 * nested boxes; if a card needs a divider inside, it probably wants to be
 * two cards or a list instead.
 */
import type { ReactNode } from "react";

/**
 * Rounded surface card with a soft shadow.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Card({ children }: { children: ReactNode }) {
  return <section className="cs-card">{children}</section>;
}
