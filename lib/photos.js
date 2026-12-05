import fs from "node:fs";
import path from "node:path";

// Reads photos in public/rooms/<folder> when the site is built
export function photosIn(folder) {
  const dir = path.join(process.cwd(), "public", "rooms", folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/rooms/${folder}/${encodeURIComponent(file)}`);
}
