import type { ReactNode } from "react";

/** Rounded surface card with a soft shadow. */
export function Card({ children }: { children: ReactNode }) {
  return <section className="cs-card">{children}</section>;
}
