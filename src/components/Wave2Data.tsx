/**
 * Data display: lists, tables, stats, charts, calendar.
 *
 * Charts are drawn with plain SVG and labelled values, no chart library:
 * the bundle stays small and every number remains readable without hover,
 * which matters on touch screens where hover does not exist.
 */
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { Badge } from "./Badge";
import { Card } from "./Card";

/**
 * One tappable row: title, quiet detail, trailing value.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ListRow({
  title,
  detail,
  trailing,
  onClick,
}: {
  title: string;
  detail?: string;
  trailing?: ReactNode;
  onClick?: () => void;
}) {
  const content = (
    <>
      <span>
        <strong>{title}</strong>
        {detail ? <small>{detail}</small> : null}
      </span>
      {trailing}
    </>
  );
  return onClick ? (
    <button type="button" className="cs-list-row" onClick={onClick}>
      {content}
    </button>
  ) : (
    <div className="cs-list-row">{content}</div>
  );
}

/**
 * Real table semantics; scroll region is labelled and focusable.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div
      className="cs-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={`${caption} (scrollable)`}
    >
      <table className="cs-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={cell} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={`${cell}-${index}`}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * One number that matters, with its label and change.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Stat({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change?: string;
}) {
  return (
    <div className="cs-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {change ? <small>{change}</small> : null}
    </div>
  );
}

/**
 * Vertical history; newest first, dots never carry meaning alone.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Timeline({
  items,
}: {
  items: readonly { when: string; title: string; detail?: string }[];
}) {
  return (
    <ol className="cs-timeline">
      {items.map((item) => (
        <li key={`${item.when}-${item.title}`}>
          <span aria-hidden />
          <div>
            <small>{item.when}</small>
            <strong>{item.title}</strong>
            {item.detail ? <p className="muted">{item.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Kanban-style card with status and a move action (no drag claim).
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function BoardCard({
  title,
  status,
  onMove,
}: {
  title: string;
  status: string;
  onMove?: () => void;
}) {
  return (
    <Card>
      <div className="cs-board-card">
        <strong>{title}</strong>
        <Badge>{status}</Badge>
        {onMove ? (
          <button type="button" className="cs-back" onClick={onMove}>
            Move to next column
          </button>
        ) : null}
      </div>
    </Card>
  );
}

const maxOf = (values: readonly number[]) => Math.max(...values, 1);

/**
 * Bars with values printed; the numbers are the text alternative.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function BarChart({
  label,
  data,
}: {
  label: string;
  data: readonly { label: string; value: number }[];
}) {
  const max = maxOf(data.map((d) => d.value));
  return (
    <figure className="cs-chart" role="group" aria-label={label}>
      {data.map((d) => (
        <div key={d.label} className="cs-bar-row">
          <span>{d.label}</span>
          <span className="cs-bar-track">
            <span style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <strong>{d.value}</strong>
        </div>
      ))}
    </figure>
  );
}

/**
 * Line chart as inline SVG; caption carries the values in words.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function LineChart({
  label,
  values,
}: {
  label: string;
  values: readonly number[];
}) {
  const max = maxOf(values);
  const points = values
    .map(
      (v, i) => `${(i / Math.max(values.length - 1, 1)) * 100},${36 - (v / max) * 32}`,
    )
    .join(" ");
  return (
    <figure className="cs-chart">
      <svg
        viewBox="0 0 100 40"
        role="img"
        aria-label={`${label}: ${values.join(", ")}`}
      >
        <polyline
          points={points}
          fill="none"
          stroke="var(--cs-accent)"
          strokeWidth="2.5"
        />
      </svg>
      <figcaption className="muted">
        {label}: {values.join(" → ")}
      </figcaption>
    </figure>
  );
}

/**
 * Donut with centre total and a legend; never colour-only.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function DonutChart({
  label,
  data,
}: {
  label: string;
  data: readonly { label: string; value: number }[];
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const first = (data[0]?.value ?? 0) / total;
  return (
    <figure className="cs-donut" role="group" aria-label={label}>
      <svg
        viewBox="0 0 42 42"
        role="img"
        aria-label={data.map((d) => `${d.label} ${d.value}`).join(", ")}
      >
        <circle
          cx="21"
          cy="21"
          r="15.9"
          fill="none"
          stroke="var(--cs-surface-2)"
          strokeWidth="6"
        />
        <circle
          cx="21"
          cy="21"
          r="15.9"
          fill="none"
          stroke="var(--cs-accent)"
          strokeWidth="6"
          strokeDasharray={`${first * 100} 100`}
          transform="rotate(-90 21 21)"
        />
        <text x="21" y="23" textAnchor="middle">
          {total}
        </text>
      </svg>
      <figcaption>
        {data.map((d) => (
          <span key={d.label}>
            {d.label}: <strong>{d.value}</strong>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/**
 * Tiny trend line for rows and stats; values in the label.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Sparkline({
  label,
  values,
}: {
  label: string;
  values: readonly number[];
}) {
  const max = maxOf(values);
  const points = values
    .map(
      (v, i) => `${(i / Math.max(values.length - 1, 1)) * 72},${22 - (v / max) * 18}`,
    )
    .join(" ");
  return (
    <svg
      className="cs-sparkline"
      viewBox="0 0 72 24"
      role="img"
      aria-label={`${label}: ${values.join(", ")}`}
    >
      <polyline points={points} fill="none" stroke="var(--cs-accent)" strokeWidth="2" />
    </svg>
  );
}

/**
 * Month grid; today and selected are labelled, not colour-only.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Calendar({
  label,
  daysInMonth = 30,
  today = 12,
  selected,
  onSelect,
}: {
  label: string;
  daysInMonth?: number;
  today?: number;
  selected: number;
  onSelect: (day: number) => void;
}) {
  const dayRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (day: number) => {
    const next = Math.min(daysInMonth, Math.max(1, day));
    onSelect(next);
    dayRefs.current[next - 1]?.focus();
  };
  return (
    <div className="cs-calendar" role="group" aria-label={label}>
      {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((weekday) => (
        <span key={weekday} className="cs-calendar-head" aria-hidden>
          {weekday}
        </span>
      ))}
      {Array.from({ length: daysInMonth }, (_, index) => index + 1).map((day) => (
        <button
          key={day}
          ref={(node) => {
            dayRefs.current[day - 1] = node;
          }}
          type="button"
          tabIndex={day === selected ? 0 : -1}
          aria-pressed={day === selected}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(day + 1);
            if (event.key === "ArrowLeft") move(day - 1);
            if (event.key === "ArrowDown") move(day + 7);
            if (event.key === "ArrowUp") move(day - 7);
          }}
          aria-label={`${label} ${day}${day === today ? ", today" : ""}${day === selected ? ", selected" : ""}`}
          onClick={() => onSelect(day)}
        >
          {day}
          {day === today ? <small>today</small> : null}
        </button>
      ))}
    </div>
  );
}

/**
 * One slide at a time, buttons first; no autoplay, no scroll trap.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Carousel({
  label,
  slides,
}: {
  label: string;
  slides: readonly { title: string; detail: string }[];
}) {
  const [index, setIndex] = useState(0);
  if (!slides.length)
    return (
      <section className="cs-carousel" aria-label={label}>
        <p className="muted">No slides yet.</p>
      </section>
    );
  const slide = slides[index % slides.length];
  return (
    <section className="cs-carousel" aria-label={label} aria-roledescription="carousel">
      <div
        aria-live="polite"
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${slides.length}`}
      >
        <strong>{slide?.title}</strong>
        <p className="muted">{slide?.detail}</p>
        <small>
          {index + 1} of {slides.length}
        </small>
      </div>
      <div className="cs-cluster">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((index + 1) % slides.length)}
        >
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </section>
  );
}

/**
 * Label/value pairs that stay aligned on narrow screens.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function KeyValue({
  items,
}: {
  items: readonly { label: string; value: string }[];
}) {
  return (
    <dl className="cs-key-value">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Read-only labels; selectable chips are the Chip component.
 *
 * Props: tags. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="cs-tag-list" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

/**
 * Star rating as a real radio group with text values.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Rating({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const starRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const choose = (n: number) => {
    const next = Math.min(5, Math.max(1, n));
    onChange(next);
    starRefs.current[next - 1]?.focus();
  };
  return (
    <div
      className="cs-rating"
      role="radiogroup"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") choose(value + 1);
        if (event.key === "ArrowLeft") choose(value - 1);
      }}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          ref={(node) => {
            starRefs.current[n - 1] = node;
          }}
          type="button"
          role="radio"
          tabIndex={n === value ? 0 : -1}
          aria-checked={n === value}
          aria-label={`${n} of 5`}
          onClick={() => onChange(n)}
        >
          <Star size={22} aria-hidden fill={n <= value ? "currentColor" : "none"} />
        </button>
      ))}
      <span aria-live="polite">{value} of 5</span>
    </div>
  );
}
