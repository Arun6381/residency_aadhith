// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import { HOTEL } from "../data/site";
// import ThemePicker from "./ThemePicker";

// const LINKS = [["/", "Home"], ["/rooms/", "Rooms"], ["/photogallarys/", "Photo Gallery"], ["/about/", "About"], ["/contact/", "Contact Us"]];
// const trim = (p) => p.replace(/\/$/, "");

// export default function Header() {
//   const path = trim(usePathname());
//   const [open, setOpen] = useState(false);

//   // Close the menu after moving to another page, or on Escape
//   useEffect(() => setOpen(false), [path]);
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && setOpen(false);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);
//   return (
//     <header>
//       <div className="wrap">
//         <Link className="brand" href="/">
//           <img className="brand-logo" src="/favicon.png" alt="" width="52" height="52" loading="lazy" decoding="async" />
//           <span>{HOTEL.name}<small>Udumalpet</small></span>
//         </Link>
//         <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav"
//           aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
//           <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
//             <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
//           </svg>
//         </button>
//         <nav id="main-nav" aria-label="Main" className={open ? "open" : ""}>
//           {LINKS.map(([href, label]) => (
//             <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={trim(href) === path ? "page" : undefined}>{label}</Link>
//           ))}
//         </nav>
//         <ThemePicker />
//       </div>
//     </header>
//   );
// }
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HOTEL } from "../data/site";
import ThemePicker from "./ThemePicker";

const LINKS = [["/", "Home"], ["/rooms/", "Rooms"], ["/photogallarys/", "Photo Gallery"], ["/about/", "About"], ["/contact/", "Contact Us"]];
const trim = (p) => p.replace(/\/$/, "");

export default function Header() {
  const path = trim(usePathname());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // On the home page the menu bar sits clear over the photo until the visitor scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after moving to another page, or on Escape
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className={scrolled || open ? "solid" : ""}>
      <div className="wrap">
        <Link className="brand" href="/">
          <img className="brand-logo" src="/fa1-Photoroom.png" alt="" width="100" height="100" loading="lazy" decoding="async" />
          <span>{HOTEL.name}<small>Udumalpet</small></span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "open" : ""}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={trim(href) === path ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <ThemePicker />
      </div>
    </header>
  );
}