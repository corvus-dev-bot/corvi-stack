/**
 * Media patterns: image, video, gallery, audio, files.
 *
 * Media keeps a fixed aspect ratio before it loads so pages never reflow
 * under the reader's thumb. Demo media is local and fictional by design.
 */
import { FileText, MapPin, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Card } from "./Card";

/**
 * Image card with fixed aspect ratio; alt text is required.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function ImageCard({
  title,
  alt,
  caption,
}: {
  title: string;
  alt: string;
  caption?: string;
}) {
  return (
    <Card>
      <figure className="cs-media">
        <div className="cs-media-art" role="img" aria-label={alt} />
        <figcaption>
          <strong>{title}</strong>
          {caption ? <p className="muted">{caption}</p> : null}
        </figcaption>
      </figure>
    </Card>
  );
}

/**
 * Video card pattern: poster, play control, transcript line. No embed.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function VideoCard({
  title,
  duration,
  transcript,
}: {
  title: string;
  duration: string;
  transcript: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <Card>
      <div className="cs-media">
        <div className="cs-media-art cs-media-art--video">
          <button
            type="button"
            aria-label={`${playing ? "Pause" : "Play"} ${title}`}
            aria-pressed={playing}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={22} aria-hidden /> : <Play size={22} aria-hidden />}
          </button>
        </div>
        <strong>{title}</strong>
        <p className="muted">
          {duration} · {playing ? "Playing preview" : "Paused"} · Transcript:{" "}
          {transcript}
        </p>
      </div>
    </Card>
  );
}

/**
 * Small gallery with labelled thumbnails and one large preview.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function Gallery({
  label,
  items,
}: {
  label: string;
  items: readonly { title: string; alt: string }[];
}) {
  const [active, setActive] = useState(0);
  const item = items[active];
  return (
    <section className="cs-gallery" aria-label={label}>
      <div className="cs-media-art" role="img" aria-label={item?.alt} />
      <strong aria-live="polite">{item?.title}</strong>
      <div className="cs-cluster" role="group" aria-label={`${label} thumbnails`}>
        {items.map((entry, index) => (
          <button
            key={entry.title}
            type="button"
            aria-pressed={index === active}
            aria-label={`Show ${entry.title}`}
            onClick={() => setActive(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

/**
 * Place card pattern with a drawn local map; no external tiles.
 *
 * Props: place, detail. Required props carry the
 * content and state; optional ones only tune presentation, so the
 * default usage stays short and reviewable at a glance.
 */
export function MapCard({ place, detail }: { place: string; detail: string }) {
  return (
    <Card>
      <div className="cs-map" role="img" aria-label={`Map preview for ${place}`}>
        <span className="cs-map-road" aria-hidden />
        <MapPin size={26} aria-hidden />
      </div>
      <strong>{place}</strong>
      <p className="muted">{detail}</p>
    </Card>
  );
}

/**
 * Audio pattern with play state and progress; no external file.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function AudioPlayer({
  title,
  seconds = 30,
}: {
  title: string;
  seconds?: number;
}) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(
      () => setElapsed((value) => Math.min(seconds, value + 1)),
      1000,
    );
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, seconds]);
  return (
    <div className="cs-audio">
      <button
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        aria-pressed={playing}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}
      </button>
      <div>
        <strong>{title}</strong>
        <progress max={seconds} value={elapsed} aria-label={`${title} progress`} />
        <small>
          {elapsed}s of {seconds}s
        </small>
      </div>
    </div>
  );
}

/**
 * One file with type, size, and an open action.
 *
 * No props to configure: variation comes from composition, which
 * keeps every call site honest about what it renders.
 */
export function FileRow({
  name,
  meta,
  onOpen,
}: {
  name: string;
  meta: string;
  onOpen?: () => void;
}) {
  return (
    <button type="button" className="cs-list-row" onClick={onOpen}>
      <span>
        <strong>
          <FileText size={18} aria-hidden /> {name}
        </strong>
        <small>{meta}</small>
      </span>
      <span>Open</span>
    </button>
  );
}
