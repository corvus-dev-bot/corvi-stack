/**
 * Navigation patterns.
 *
 * Breadcrumbs, pagination, tabs, back button and skip link. The skip link is
 * first in the tab order on purpose: keyboard users should not have to tab
 * through the whole header on every page.
 */
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";

/**
 * Where-am-I trail; last item is the current page, not a link.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Breadcrumbs({
  trail,
  onNavigate,
}: {
  trail: readonly string[];
  onNavigate?: (label: string) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="cs-breadcrumbs">
      <ol>
        {trail.map((label, index) => (
          <li key={`${label}-${index}`}>
            {index === trail.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <button type="button" onClick={() => onNavigate?.(label)}>
                {label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Page numbers with prev/next; current page announced.
 *
 * Long ranges collapse to first … neighbours … last so the control stays
 * on one line at phone width instead of wrapping its last buttons.
 *
 * Props: page (1-based current), pages (total), onChange.
 */
export function Pagination({
  page,
  pages,
  onChange,
}: {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}) {
  // Keep first, last, and the current page with one neighbour each side;
  // everything else becomes a single ellipsis gap.
  const wanted = new Set(
    [1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages),
  );
  const items: (number | "gap")[] = [];
  for (let n = 1; n <= pages; n += 1) {
    if (wanted.has(n)) items.push(n);
    else if (items[items.length - 1] !== "gap") items.push("gap");
  }
  return (
    <nav aria-label="Pagination" className="cs-pagination">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={18} aria-hidden />
      </button>
      {items.map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="cs-pagination-gap" aria-hidden>
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={18} aria-hidden />
      </button>
    </nav>
  );
}

/**
 * Peer views of one area; arrow keys move between tabs.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Tabs({
  label,
  tabs,
}: {
  label: string;
  tabs: readonly { label: string; content: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };
  return (
    <div className="cs-tabs">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") select((active + 1) % tabs.length);
          if (event.key === "ArrowLeft")
            select((active - 1 + tabs.length) % tabs.length);
          if (event.key === "Home") select(0);
          if (event.key === "End") select(tabs.length - 1);
        }}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-controls={`${baseId}-panel`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="cs-tab-panel"
      >
        {tabs[active]?.content}
      </div>
    </div>
  );
}

/**
 * Back affordance with a label, never icon-only.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function BackButton({
  label = "Back",
  onClick,
}: {
  label?: string;
  onClick?: () => void;
}) {
  return (
    <button type="button" className="cs-back" onClick={onClick}>
      <ArrowLeft size={18} aria-hidden /> {label}
    </button>
  );
}

/**
 * First focusable thing on the page; jumps past navigation.
 *
 * Props: targetId. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function SkipLink({ targetId = "main" }: { targetId?: string }) {
  return (
    <a className="cs-skip" href={`#${targetId}`}>
      Skip to content
    </a>
  );
}
