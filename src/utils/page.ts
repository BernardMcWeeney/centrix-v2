import { getSeoMeta, sanitizeHref } from "emdash";
import type { ContentEntry } from "emdash";
import type { Page } from "../../emdash-env";

export function seoFor(page: ContentEntry<Page>, origin: string, path: string) {
  const image = sanitizeHref(page.data.share_image || page.data.cover?.src);
  let shareImage = new URL("/images/centrix-social.jpg", origin);
  if (image) {
    try {
      const candidate = new URL(image, origin);
      if (candidate.protocol === "http:" || candidate.protocol === "https:") shareImage = candidate;
    } catch {
      // Use the Centrix social image when an editor enters an invalid URL.
    }
  }
  return getSeoMeta(page, {
    siteUrl: origin,
    path,
    defaultTitle: page.data.search_title || `${page.data.title} | Centrix`,
    defaultDescription: page.data.search_description || page.data.summary || undefined,
    defaultOgImage: shareImage.href,
  });
}

export function formatDate(date: string | null | undefined) {
  if (!date) return undefined;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-IE", { dateStyle: "long", timeZone: "UTC" }).format(parsed);
}
