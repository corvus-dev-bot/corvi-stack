import type { ReactNode } from "react";

/** Small status pill. */
export function Badge({ children }: { children: ReactNode }) {
  return <span className="cs-badge">{children}</span>;
}
