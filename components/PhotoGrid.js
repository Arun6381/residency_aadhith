"use client";
import { useState } from "react";
import Lightbox from "./Lightbox";

const INITIAL_COUNT = 3;

export default function PhotoGrid({ photos, name, initialCount = INITIAL_COUNT }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const total = photos.length;
  const move = (step) => setIndex((i) => (i + step + total) % total);

  if (!total) return null;

  const hasMore = total > initialCount;
  const visible = expanded || !hasMore ? photos : photos.slice(0, initialCount);

  return (
    <>
      <div className="photo-grid">
        {visible.map((src, i) => (
          <button key={src} type="button" className="photo-card"
            aria-label={`Enlarge ${name} photo ${i + 1}`}
            onClick={() => { setIndex(i); setOpen(true); }}>
            <img src={src} alt={`${name}, photo ${i + 1}`} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {hasMore && (
        <div className="photo-actions">
          <button
            type="button"
            className="btn alt"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show fewer photos" : `Show all ${total} photos`}
          </button>
        </div>
      )}
      <Lightbox photos={photos} name={name} index={index} open={open}
        onClose={() => setOpen(false)} onMove={move} />
    </>
  );
}
