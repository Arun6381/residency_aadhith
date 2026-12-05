"use client";
import { useEffect, useRef } from "react";

export function useSwipe(total, move) {
  const touchX = useRef(null);
  return {
    onTouchStart: (e) => { touchX.current = e.touches[0].clientX; },
    onTouchEnd: (e) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (total > 1 && Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    },
  };
}

export default function Lightbox({ photos, name, index, open, onClose, onMove }) {
  const dialog = useRef(null);
  const swipe = useSwipe(photos.length, onMove);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [open]);

  if (!open) return null;

  const total = photos.length;
  return (
    <dialog ref={dialog} className="lightbox" aria-label={`${name} photos`} onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") onMove(-1);
        if (e.key === "ArrowRight") onMove(1);
      }}>
      <div className="top">
        <span>{name} · {index + 1} / {total}</span>
        <button type="button" className="close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
      </div>
      <div className="stage" {...swipe}>
        <img src={photos[index]} alt={`${name}, photo ${index + 1}`} loading="lazy" decoding="async" />
        {total > 1 && (
          <>
            <button type="button" className="arrow prev" aria-label="Previous photo" onClick={() => onMove(-1)}>‹</button>
            <button type="button" className="arrow next" aria-label="Next photo" onClick={() => onMove(1)}>›</button>
          </>
        )}
      </div>
    </dialog>
  );
}
