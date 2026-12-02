import { readFile } from "node:fs/promises";

const [address, mode] = process.argv.slice(2);
if (!address || (mode && mode !== "--refresh-audit-copy")) {
  throw new Error("Usage: node scripts/install-redesign-content.mjs <CMS origin> [--refresh-audit-copy]");
}
const { origin, hostname, protocol } = new URL(address);
const local = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
const token = process.env.EMDASH_TOKEN;
if (!local && (protocol !== "https:" || !token)) {
  throw new Error("Use an HTTPS CMS origin and set EMDASH_TOKEN for an EmDash administrator.");
}

const seed = JSON.parse(await readFile(new URL("../seed/seed.json", import.meta.url), "utf8"));
const headers = { "Content-Type": "application/json", "X-EmDash-Request": "1", Origin: origin };
if (token) {
  headers.Authorization = `Bearer ${token}`;
} else {
  const response = await fetch(`${origin}/_emdash/api/setup/dev-bypass?content=0&redirect=/_emdash/admin`, { redirect: "manual" });
  const cookies = response.headers.getSetCookie().map((cookie) => cookie.split(";")[0]);
  if (!response.ok || !cookies.length) throw new Error("EmDash did not start a local development session.");
  headers.Cookie = cookies.join("; ");
}

async function request(path, { method = "GET", data, optional = false } = {}) {
  const response = await fetch(`${origin}/_emdash/api${path}`, {
    method,
    headers,
    redirect: "error",
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  const payload = await response.json();
  if (optional && response.status === 404) return null;
  if (!response.ok || !payload.success) {
    throw new Error(`${method} ${path}: ${payload.error?.message ?? response.status}`);
  }
  return payload.data;
}

if (mode === "--refresh-audit-copy") {
  const { refreshAuditCopy } = await import("./audit-copy.mjs");
  await refreshAuditCopy(seed, request);
} else {
  const { fields, ...testimonials } = seed.collections.find(({ slug }) => slug === "testimonials");
  const collection = "/schema/collections/testimonials";
  if (!await request(collection, { optional: true })) {
    await request("/schema/collections", { method: "POST", data: { ...testimonials, routable: false } });
  }
  const { items } = await request(`${collection}/fields`);
  const existingFields = new Map(items.map((field) => [field.slug, field]));
  for (const [sortOrder, field] of fields.entries()) {
    const existing = existingFields.get(field.slug);
    if (!existing) {
      await request(`${collection}/fields`, {
        method: "POST", data: { validation: null, sortOrder, ...field },
      });
    } else if (field.slug === "quote" && existing.label === "Approved quote") {
      await request(`${collection}/fields/quote`, {
        method: "PUT", data: { label: field.label, validation: existing.validation ?? null },
      });
    }
  }

  const newPages = new Set([
    "audits", "ai-enabled-threats", "azure", "cisco-meraki", "azure-infrastructure-audit",
    "business-network-audit", "meraki-network-audit", "cybersecurity-posture-assessment",
    "website-security-audit", "complete-technology-audit", "technology-projects", "managed-it",
    "sample-assessment-report", "sharepoint-consultancy", "microsoft-licensing-optimisation",
    "solutions", "resources", "how-we-work",
  ]);
  const clientCases = new Set(["greenberry", "city-of-dublin-etb", "susi", "national-childrens-hospital-school", "solas"]);
  for (const [collectionSlug, slugs] of [["pages", newPages], ["case_studies", clientCases], ["testimonials", clientCases]]) {
    const path = `/content/${collectionSlug}`;
    for (const { slug, data } of seed.content[collectionSlug].filter((entry) => slugs.has(entry.slug))) {
      const existing = await request(`${path}/${slug}`, { optional: true });
      if (existing) {
        console.log(`Kept ${collectionSlug}/${slug} (${existing.item.status})`);
        continue;
      }
      const created = await request(path, { method: "POST", data: { slug, data } });
      try {
        await request(`${path}/${created.item.id}/publish`, {
          method: "POST", data: { _rev: created._rev },
        });
      } catch (error) {
        throw new Error(`Created ${collectionSlug}/${slug} as a draft. Review and publish it in EmDash.`, { cause: error });
      }
      console.log(`Published ${collectionSlug}/${slug}`);
    }
  }

  const { collections: indexedCollections } = await request("/search/stats");
  for (const { slug, fields } of seed.collections.filter(({ supports }) => supports.includes("search"))) {
    const path = `/schema/collections/${slug}/fields`;
    const { items } = await request(path);
    const desired = new Set(fields.filter((field) => field.searchable).map((field) => field.slug));
    const changes = items.filter((field) => desired.has(field.slug) && !field.searchable);
    for (const field of changes) {
      await request(`${path}/${field.slug}`, {
        method: "PUT", data: { searchable: true, validation: field.validation ?? null },
      });
    }
    if (changes.length || !Object.hasOwn(indexedCollections, slug)) {
      await request("/search/enable", { method: "POST", data: { collection: slug, enabled: true } });
      console.log(`Enabled public search for ${slug}`);
    }
  }
}
