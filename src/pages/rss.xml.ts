import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";
import { contentPath } from "../utils/routes";
import { xml, xmlResponse } from "../utils/xml";

export const GET: APIRoute = async ({ site, url }) => {
  const origin = (site ?? url).origin;
  const { entries, error } = await getEmDashCollection("articles", {
    status: "published", limit: 30, orderBy: { display_date: "desc", title: "asc" },
  });
  if (error) throw error;
  const items = entries.map(({ id, data }) => {
    const href = xml(new URL(contentPath("news", id), origin).href);
    const pubDate = new Date(data.display_date ?? "");
    const date = Number.isNaN(pubDate.getTime()) ? "" : `<pubDate>${pubDate.toUTCString()}</pubDate>`;
    return `<item><title>${xml(data.title)}</title><link>${href}</link><guid isPermaLink="true">${href}</guid><description>${xml(data.summary ?? "")}</description>${date}</item>`;
  });
  return xmlResponse(`<rss version="2.0"><channel><title>Centrix Insights</title><link>${xml(new URL("/news/", origin).href)}</link><description>Cybersecurity, enterprise IT and technology insights from Centrix.</description>${items.join("")}</channel></rss>`, "application/rss+xml");
};
