"use client";
import { useEffect, useState } from "react";

const SECONDS = 6; // time each banner photo stays

// Full-width banner photos with left and right arrows. Several photos fade into each other.
export default function HeroPhotos({ photos }) {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const move = (step) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    if (total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [total, index]);

  return (
    <>
      <div className="hero-photos" aria-hidden="true">
        {photos.map((src, i) => (
          <img key={src} src={src} alt="" className={i === index ? "on" : ""} fetchPriority={i === 0 ? "high" : undefined} />
        ))}
      </div>
      {total > 1 && (
        <>
          <button type="button" className="hero-arrow prev" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
          <button type="button" className="hero-arrow next" aria-label="Next photo" onClick={() => move(1)}>›</button>
        </>
      )}
    </>
  );
}
