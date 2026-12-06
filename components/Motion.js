"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elements that rise into view as the visitor scrolls
const TARGETS = "main section h1, main section h2, main section > p, .exp-banner, .facts li, .room, .amenities, .reviews-head, .review-card, .owner-card, .photo-card, .map, .talk, footer .cols";

export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...document.querySelectorAll(TARGETS)];
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
        const el = entry.target;
        observer.unobserve(el);
        el.style.opacity = "";
        el.animate(
          [{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }],
          { duration: 800, delay: i * 120, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
        );
      });
    }, { threshold: 0.12 });
    items.forEach((el) => { el.style.opacity = "0"; observer.observe(el); });
    return () => {
      observer.disconnect();
      items.forEach((el) => { el.style.opacity = ""; });
    };
  }, [path]);

  return null;
}
