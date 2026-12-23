/**
 * Badge — small status label.
 *
 * For counts and short states that sit beside a title. Keep the text to one
 * or two words; anything longer belongs in body copy, not a badge.
 */
import type { ReactNode } from "react";

/**
 * Small status pill.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Badge({ children }: { children: ReactNode }) {
  return <span className="cs-badge">{children}</span>;
}
