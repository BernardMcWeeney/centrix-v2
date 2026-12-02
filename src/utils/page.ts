import { getSeoMeta, sanitizeHref } from "emdash";
import type { ContentEntry, PortableTextBlock } from "emdash";
import type { Page } from "../../emdash-env";

interface ImportedSeoFields {
  search_title?: string;
  search_description?: string;
  share_image?: string;
}

export function seoFor(
  page: ContentEntry<Page>,
  origin: string,
  path: string,
  defaults: { title?: string; description?: string } = {},
) {
  const data = page.data as Page & ImportedSeoFields;
  const image = sanitizeHref(data.share_image || data.cover?.src);
  const home = path === "/";
  let shareImage = new URL(home ? "/images/centrix-atlantic.webp" : "/images/centrix-social.jpg", origin);
  if (image && !home) {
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
    defaultTitle: defaults.title || data.search_title || `${data.title} | Centrix`,
    defaultDescription: defaults.description || data.search_description || data.summary || undefined,
    defaultOgImage: shareImage.href,
  });
}

export function formatDate(date: string | null | undefined) {
  if (!date) return undefined;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-IE", { dateStyle: "long", timeZone: "UTC" }).format(parsed);
}

const oldAboutIntro = [
  "Work with Centrix · View services",
  "2018Established",
  "Duleek, Co. MeathBase",
  "UniFi, Microsoft, Security, AIFocus",
  "Practical consultancyApproach",
];
const aboutHeadings = new Map([
  ["Good technology should be reliable, secure, understandable, and useful.", "How we work"],
  ["Support for the full technology picture.", "When we can help"],
]);

function blockText(block?: PortableTextBlock) {
  if (block?._type !== "block" || !("children" in block) || !Array.isArray(block.children)) return "";
  return block.children.map((child) => typeof child?.text === "string" ? child.text : "").join("").trim();
}

// Older CMS databases still have these sections as flat imported text.
export function pageBodyFor(path: string, body?: PortableTextBlock[] | null) {
  if (!body?.length) return body;
  if (path === "/about/" && oldAboutIntro.every((text, index) => blockText(body[index]) === text)) {
    return body.slice(oldAboutIntro.length).map((block) => {
      const heading = "style" in block && block.style === "h2" ? aboutHeadings.get(blockText(block)) : undefined;
      return heading ? { ...block, children: [{ _type: "span", text: heading }] } : block;
    });
  }
  if (path === "/contact/" && blockText(body[0]) === "FAQ" && blockText(body[1]) === "Frequently Asked Questions") {
    const nextSection = body.findIndex((block, index) => index > 1 && "style" in block && block.style === "h2");
    return body.slice(nextSection === -1 ? body.length : nextSection);
  }
  return body;
}
