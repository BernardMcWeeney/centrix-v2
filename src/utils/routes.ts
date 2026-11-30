export const collectionsByPrefix = {
  "": "pages",
  services: "services",
  "services/microsoft-365": "microsoft_services",
  "services/intune": "intune_services",
  "services/networking": "network_services",
  "services/security": "security_services",
  "services/ai-services": "ai_services",
  "case-studies": "case_studies",
  news: "articles",
} as const;

export type Collection = (typeof collectionsByPrefix)[keyof typeof collectionsByPrefix];

export const pageSize = 9;

export function contentPath(prefix: string, slug: string) {
  if (!prefix && slug === "home") return "/";
  return `/${[prefix, encodeURIComponent(slug)].filter(Boolean).join("/")}/`;
}

const crumbNames: Record<string, string> = {
  services: "Services",
  "services/microsoft-365": "Microsoft 365",
  "services/intune": "Microsoft Intune",
  "services/networking": "Business networking",
  "services/security": "Cybersecurity",
  "services/ai-services": "AI services",
  "case-studies": "Case studies",
  news: "Insights",
};

export function breadcrumbsFor(prefix: string, title: string, path: string) {
  const parts = prefix.split("/").filter(Boolean);
  const crumbs = [{ label: "Home", url: "/" }];
  for (let i = 0; i < parts.length; i++) {
    const part = parts.slice(0, i + 1).join("/");
    // The specific security services share the top-level Security overview.
    const url = part === "services/security" ? "/security/" : `/${part}/`;
    crumbs.push({ label: crumbNames[part], url });
  }
  return [...crumbs, { label: title, url: path }];
}
