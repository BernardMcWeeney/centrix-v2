import type { MediaValue } from "emdash";

const caseCovers = new Map([
  ["/case-studies/microsoft-cloud/", { previous: "/news-placeholder-2.jpg", src: "/images/centrix-case-microsoft.webp" }],
  ["/case-studies/networking-premises/", { previous: "/news-placeholder-3.jpg", src: "/images/centrix-case-networking.webp" }],
  ["/case-studies/security-readiness/", { previous: "/news-placeholder-4.jpg", src: "/images/centrix-case-security.webp" }],
]);

export function caseStudyCover(path: string, image?: MediaValue | null): MediaValue | null | undefined {
  const stock = caseCovers.get(path);
  if (!stock || image?.src !== stock.previous) return image;
  return { ...image, id: stock.src, src: stock.src, alt: "" };
}
