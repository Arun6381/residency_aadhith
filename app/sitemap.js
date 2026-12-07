import { SITE_URL, ALL_PATHS } from "../data/seo";

export const dynamic = "force-static";

export default function sitemap() {
  return ALL_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/rooms/" ? 0.9 : 0.7,
  }));
}
