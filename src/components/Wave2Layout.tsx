/**
 * Layout primitives: container, section, cluster, grid.
 *
 * Spacing decisions live here once, as named primitives, instead of margin
 * values sprinkled through pages. Consistent rhythm is what makes separate
 * pages feel like one product.
 */
import type { ReactNode } from "react";
import { Button } from "./Button";

/**
 * Static page-end content: links, small print. Not navigation.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Footer({ children }: { children: ReactNode }) {
  return <footer className="cs-footer">{children}</footer>;
}

/**
 * Wrapping row of related items with even gaps.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Cluster({ children }: { children: ReactNode }) {
  return <div className="cs-cluster">{children}</div>;
}

/**
 * Responsive grid that collapses to one column on phones.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Grid({ children }: { children: ReactNode }) {
  return <div className="cs-grid">{children}</div>;
}

/**
 * Centred reading column with phone-safe padding.
 *
 * Props: children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Container({ children }: { children: ReactNode }) {
  return <div className="cs-container">{children}</div>;
}

/**
 * Titled region with a heading level that keeps the outline honest.
 *
 * Props: title, children. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cs-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

/**
 * Opening block: one promise, one action, no decoration debt.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Hero({
  title,
  detail,
  actionLabel,
  onAction,
}: {
  title: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <section className="cs-hero">
      <h3>{title}</h3>
      <p className="muted">{detail}</p>
      {actionLabel ? (
        <Button variant="accent" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </section>
  );
}
