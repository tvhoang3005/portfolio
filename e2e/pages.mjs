import { readFileSync } from "node:fs";

/** Every published page, read from the sitemap that `npm run build` wrote. */
const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");

export const pages = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);

if (pages.length === 0) throw new Error("The built sitemap lists no pages");
