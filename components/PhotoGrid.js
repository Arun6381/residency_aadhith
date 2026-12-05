"use client";
import { useState } from "react";
import Lightbox from "./Lightbox";

export default function PhotoGrid({ photos, name }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const total = photos.length;
  const move = (step) => setIndex((i) => (i + step + total) % total);

  if (!total) return null;

  return (
    <>
      <div className="photo-grid">
        {photos.map((src, i) => (
          <button key={src} type="button" className="photo-card"
            aria-label={`Enlarge ${name} photo ${i + 1}`}
            onClick={() => { setIndex(i); setOpen(true); }}>
            <img src={src} alt={`${name}, photo ${i + 1}`} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      <Lightbox photos={photos} name={name} index={index} open={open}
        onClose={() => setOpen(false)} onMove={move} />
    </>
  );
}
