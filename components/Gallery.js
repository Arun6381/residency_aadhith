"use client";
import { useEffect, useRef, useState } from "react";
import Lightbox, { useSwipe } from "./Lightbox";

const SECONDS = 3.5; // time each photo stays on the card

export default function Gallery({ photos, name }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(() => new Set([0]));
  const boxRef = useRef(null);
  const total = photos.length;
  const move = (step) => setIndex((i) => (i + step + total) % total);
  const swipe = useSwipe(total, move);

  // Observe visibility so off-screen sliders pause auto-scroll and defer non-visible slides
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load current and adjacent slides once the gallery is near the viewport
  useEffect(() => {
    if (!inView || !total) return;
    setLoaded((prev) => {
      const nextIdx = (index + 1) % total;
      const prevIdx = (index - 1 + total) % total;
      if (prev.has(index) && prev.has(nextIdx) && prev.has(prevIdx)) return prev;
      const next = new Set(prev);
      next.add(index);
      next.add(nextIdx);
      next.add(prevIdx);
      return next;
    });
  }, [inView, index, total]);

  // Auto scroll, unless off-screen, hovered, enlarged, or visitor prefers less motion
  useEffect(() => {
    if (!inView || total < 2 || paused || open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [inView, total, paused, open, index]);

  if (!total) return <div className="photo">Photo coming soon</div>;

  return (
    <>
      <div ref={boxRef} className="photo" {...swipe}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}>
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {photos.map((src, i) => (
            <button key={src} type="button" className="slide" tabIndex={i === index ? 0 : -1}
              aria-label={`Enlarge ${name} photo ${i + 1}`} onClick={() => setOpen(true)}>
              {loaded.has(i) && <img src={src} alt={`${name}, photo ${i + 1}`} loading="lazy" decoding="async" />}
            </button>
          ))}
        </div>
        {total > 1 && (
          <>
            <button type="button" className="arrow prev" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
            <button type="button" className="arrow next" aria-label="Next photo" onClick={() => move(1)}>›</button>
            <span className="count">{index + 1} / {total}</span>
          </>
        )}
      </div>

      <Lightbox photos={photos} name={name} index={index} open={open}
        onClose={() => setOpen(false)} onMove={move} />
    </>
  );
}
