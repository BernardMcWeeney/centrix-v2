import type { MediaValue } from "emdash";

export interface TestimonialPhoto {
  src: string;
  width: number;
  height: number;
  small?: { src: string; width: number };
  alt?: string;
  caption?: string;
  credit?: { label: string; href: string };
}

export const testimonialPhotos: Partial<Record<string, TestimonialPhoto>> = {
  "city-of-dublin-etb": {
    src: "/images/testimonials/city-of-dublin-etb.webp",
    width: 590,
    height: 505,
    alt: "The stone façade of Pembroke Town Hall on Merrion Road",
    caption: "City of Dublin ETB head office, Ballsbridge",
    credit: { label: "Sarah777 / Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:IMG_BallsbridgeVillage2140.jpg" },
  },
  "national-childrens-hospital-school": {
    src: "/images/testimonials/new-childrens-hospital.webp",
    width: 960,
    height: 719,
    small: { src: "/images/testimonials/new-childrens-hospital-small.webp", width: 680 },
    alt: "Aerial view of the hospital’s oval roof and garden courtyards",
    caption: "New Children’s Hospital, Dublin",
    credit: { label: "BAM Ireland", href: "https://www.bamireland.ie/case-studies/national-childrens-hospital-ireland" },
  },
};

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
