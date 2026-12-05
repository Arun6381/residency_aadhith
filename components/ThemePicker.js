"use client";
import { useEffect, useRef, useState } from "react";

// id must match a theme in app/globals.css. swatch = [background, accent]
const THEMES = [
  { id: "light", label: "Light", text: "Clean white and warm tones", swatch: ["#f8f6f2", "#d62839"] },
  { id: "dark", label: "Dark", text: "Deep navy and bright accents", swatch: ["#0b0f1a", "#818cf8"] },
  { id: "ocean", label: "Ocean", text: "Cool blue and sky tones", swatch: ["#e8f1fc", "#0066cc"] },
  { id: "nature", label: "Nature", text: "Fresh green and earthy tones", swatch: ["#eef6f0", "#23793f"] },
];

export default function ThemePicker() {
  const [theme, setTheme] = useState("light");
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const current = THEMES.find((t) => t.id === theme) || THEMES[0];

  useEffect(() => setTheme(document.documentElement.dataset.theme || "light"), []);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !box.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(id) {
    setTheme(id);
    setOpen(false);
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem("theme", id); } catch {}
  }

  return (
    <div className="picker" ref={box}>
      <button type="button" className="picker-btn" aria-expanded={open} aria-controls="theme-panel"
        aria-label={`Choose theme. Current: ${current.label}`} onClick={() => setOpen(!open)}>
        <span className="dot" style={{ background: current.swatch[1] }} />
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.500-2.200-.6-1.400.3-2.800 1.800-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10Z" />
          <path strokeWidth="2.6" strokeLinecap="round" d="M7.500 12h.01M9.500 7.800h.01M14.500 7.800h.01" />
        </svg>
      </button>
      {open && (
        <div className="panel" id="theme-panel" role="group" aria-label="Choose theme">
          <p>Choose theme</p>
          {THEMES.map((t) => (
            <button key={t.id} type="button" aria-pressed={t.id === current.id} onClick={() => choose(t.id)}>
              <span className="swatch" style={{ background: `linear-gradient(90deg, ${t.swatch[0]} 65%, ${t.swatch[1]} 65%)` }} />
              <span className="info"><strong>{t.label}</strong><small>{t.text}</small></span>
              <span className="tick" aria-hidden="true">{t.id === current.id ? "✓" : ""}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
