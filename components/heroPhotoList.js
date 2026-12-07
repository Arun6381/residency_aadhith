import fs from "node:fs";
import path from "node:path";

// ---- Settings ----
const FOLDER = "rooms/Hotel-images"; // inside the public folder
const MAX = 2;                       // most photos the banner will use
const PICK = ["Aadhith Residency.png", "Hotalimage1.png"];                     // optional: choose photos and their order, e.g. ["front.jpg.jpeg", "Aadhith Residency.png"]
// With PICK empty, the first MAX photos in file name order are used.

export function heroPhotoList() {
  const dir = path.join(process.cwd(), "public", ...FOLDER.split("/"));
  if (!fs.existsSync(dir)) return [];
  const all = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const chosen = PICK.length ? PICK.filter((f) => all.includes(f)) : all;
  return chosen.slice(0, MAX).map((f) => `/${FOLDER}/${encodeURIComponent(f)}`);
}
