import fs from "node:fs";
import path from "node:path";

// Reads image files in public/<segments...> when the site is built
export function publicPhotosIn(...segments) {
  const dir = path.join(process.cwd(), "public", ...segments);
  if (!fs.existsSync(dir)) return [];
  const prefix = `/${segments.map(encodeURIComponent).join("/")}`;
  return fs.readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `${prefix}/${encodeURIComponent(file)}`);
}

// Reads photos in public/rooms/<folder> when the site is built
export function photosIn(folder) {
  return publicPhotosIn("rooms", folder);
}
