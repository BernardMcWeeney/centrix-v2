import type { APIRoute } from "astro";
import { getContentSeo, getEmDashCollection } from "emdash";
import { collectionsByPrefix, contentPath, pageSize } from "../utils/routes";
import { xml, xmlResponse } from "../utils/xml";

export const GET: APIRoute = async ({ site, url }) => {
  const origin = (site ?? url).origin;
  let newsCount = 0;
  let hasNewsArchive = false;
  const batches = await Promise.all(Object.entries(collectionsByPrefix).map(async ([prefix, collection]) => {
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const result = await getEmDashCollection(collection, { status: "published", limit: 100, cursor });
      if (result.error) throw result.error;
      for (const entry of result.entries) {
        const seo = getContentSeo(entry);
        const path = contentPath(prefix, entry.id);
        if (collection === "articles") newsCount++;
        if (seo?.noIndex) continue;
        if (seo?.canonical) {
          try {
            if (new URL(seo.canonical, origin).href !== new URL(path, origin).href) continue;
          } catch {
            // An invalid override should not prevent the sitemap from rendering.
          }
        }
        if (path === "/news/") hasNewsArchive = true;
        paths.push(path);
      }
      cursor = result.nextCursor;
    } while (cursor);
    return paths;
  }));
  const paths = batches.flat();
  if (hasNewsArchive) {
    for (let page = 2; page <= Math.ceil(newsCount / pageSize); page++) paths.push(`/news/page/${page}/`);
  }
  const locations = [...new Set(paths)].sort().map((path) => `<url><loc>${xml(new URL(path, origin).href)}</loc></url>`);
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.join("\n")}\n</urlset>`);
};
