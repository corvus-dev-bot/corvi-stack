import { AlertTriangle, Inbox } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";

/** Designed empty state — never a blank box. */
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="cs-state">
      <Inbox size={28} aria-hidden />
      <h2>{title}</h2>
      {children ? <p className="muted">{children}</p> : null}
    </div>
  );
}

/** Designed loading state with skeleton rows. */
export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div className="cs-state" role="status" aria-label={label}>
      <div className="cs-skeleton" aria-hidden>
        <div style={{ width: "62%" }} />
        <div style={{ width: "88%" }} />
        <div style={{ width: "44%" }} />
      </div>
      <p className="muted">{label}…</p>
    </div>
  );
}

/** Designed error state with an optional retry action. */
export function ErrorState({
  title,
  children,
  onRetry,
}: {
  title: string;
  children?: ReactNode;
  onRetry?: () => void;
}) {
  return (
    <div className="cs-state cs-state--error" role="alert">
      <AlertTriangle size={28} aria-hidden />
      <h2>{title}</h2>
      {children ? <p className="muted">{children}</p> : null}
      {onRetry ? (
        <Button variant="ghost" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}
