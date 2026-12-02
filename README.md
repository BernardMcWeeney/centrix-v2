# Centrix v2

Centrix’s website runs on Astro 7, EmDash 1.6 and Tailwind CSS 4 with Cloudflare Workers, D1 and R2. It presents Centrix’s IT and cybersecurity audits, Microsoft and Azure expertise, business networking, case studies and insights.

## Run locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Astro. On first run, add `/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin` to that URL to load the Centrix content and sign in as the local development editor. The loopback development server uses local Workers storage.

## Edit the site

Open `/_emdash/admin`. Basic pages and case studies use a heading, introduction, cover image and body. Insights also have a publication date in `YYYY-MM-DD` format for the archive and RSS. Use the SEO panel for search and sharing overrides.

The Pages entry with slug `home` controls the homepage heading, introduction and hero image. Use two short sentences to give the second one the accent colour. Use **Menus → Primary** to edit the mega menu. Each top-level group links to its overview, its child groups form the columns, and their children are the links. Use **Service catalogue** to edit the full list at `/services/`.

Publish approved feedback in **Testimonials**. Enter the client name and feedback with the star rating, organisation, job title and logo where available. Select **Display as an engagement summary** for paraphrased or drafted copy. Use the same slug as a case study to link the slide to that case. The live homepage uses published entries. Use a signed preview for changes to routable draft entries.

The client marks come from the Greenberry site icon, the City of Dublin ETB site, the SUSI site and the SOLAS mark published by City of Dublin ETB. The National Children’s Hospital School card displays the school name. The logo can be added in EmDash when supplied. [Greenberry](https://greenberry.ie/) · [City of Dublin ETB](https://www.cityofdublinetb.ie/) · [SUSI](https://www.susi.ie/)

Two testimonial slides use location photography. The Ballsbridge head office photo is a crop of a public-domain photograph by Sarah777. The hospital school slide pairs the school’s network audit with an aerial view of the new Children’s Hospital from BAM Ireland. [Pembroke Town Hall photo](https://commons.wikimedia.org/wiki/File:IMG_BallsbridgeVillage2140.jpg) · [BAM Ireland project photo](https://www.bamireland.ie/case-studies/national-childrens-hospital-ireland)

Standard assessments are €4,999 including VAT. The Complete Business Technology Audit is quoted to the agreed scope. Set the fee in `src/config/assessments.ts` for the catalogue, individual pages and Service Offer structured data. Visitors can book the standard scope or use the tailored quote link on the assessment page.

## Update an existing CMS

Existing EmDash databases keep their editorial content when the application is redeployed. Install missing pages, case studies and testimonials and enable public content search with the installer. Existing databases do not automatically import new seed entries when the app is rebuilt.

```sh
node scripts/install-redesign-content.mjs http://127.0.0.1:4321
```

For an existing hosted instance, use its HTTPS origin and pass an EmDash administrator token through `EMDASH_TOKEN`. The installer creates missing records and preserves existing editorial entries. The app supplies its default mega menu when the existing Primary menu predates the Solutions group. Copy the nested Primary and footer menus from `seed/seed.json` into EmDash to make that layout editable. The new testimonial fields are added to existing collections.

Run the installer with `--refresh-audit-copy` to update audit and service copy in an existing CMS. It matches the original copy in published entries and search metadata, and skips entries with pending drafts or scheduled changes.

Fresh databases use the simplified field model. To simplify an existing one, back it up and compare its Content Types with `seed/seed.json`. Copy any custom values from Search title, Search description and Social share image into the native SEO panel before removing the three old fields. Review the retired homepage fields and the old section labels on Pages, Insights and Case studies before removing those fields. EmDash field deletion removes the stored values.

## Search and AI discovery

Centrix serves the public crawlable page HTML and `/sitemap.xml` from its published content. Legacy sitemap URLs redirect to it. EmDash generates `/robots.txt` and the page-level SEO metadata. Keep Settings → General → Site URL and the build-time `SITE_URL` aligned with the public hostname. For a live rollout, verify the sitemap and robots response and submit the new sitemap in Google Search Console.

Google’s generative search uses the same crawlable and indexable pages as Search. OpenAI uses `OAI-SearchBot` for ChatGPT search. Search crawler access and training preferences can be configured separately. EmDash keeps the robots and training controls under **Settings → SEO**. [Google Search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)

EmDash’s built-in `/_emdash/api/mcp` is authenticated for CMS editing tools. Centrix also registers EmDash’s browser WebMCP `search_site` tool in browsers that support it. The tool searches published content through EmDash’s public search index. [EmDash AI tools](https://docs.emdashcms.com/guides/ai-tools/)

## Deploy to Cloudflare

```sh
npm run typecheck
npm run build
npx wrangler deploy --dry-run
```

Wrangler deploys the `centrix-v2` Worker with its own D1 database, R2 media bucket and KV session namespace. Use `npm run deploy` for code releases. Set `SITE_URL` at build time when the intended canonical origin differs from `https://centrix.ie`. Set `EMDASH_SITE_URL` for the hostname where editors register passkeys and sign in.

The Worker serves [centrix.ie](https://centrix.ie/) in production. Its `workers.dev` address supports EmDash sign-in handover. In the existing admin session, open Settings → General and select **Continue on centrix.ie**, then register a passkey on the production domain. The previous sitemap URLs redirect to `/sitemap.xml`, and `/rss.xml` still serves the feed.

## Maintain EmDash

- `src/live.config.ts` registers the native EmDash live collection. `src/worker.ts` delegates requests and scheduled publishing to the EmDash Cloudflare adapter. Centrix templates and blocks live in `src/`.
- The first setup imports `seed/seed.json`. Use EmDash Admin or the CLI for edits and schema changes on a deployed site. Bring schema changes back into the seed for fresh environments and regenerate types with `npx emdash types --url <cms-url>`.
- Keep `emdash` and `@emdash-cms/cloudflare` at the same exact version. Start with `npx upgrade-emdash@latest --dry-run`. Review the upstream upgrade work order and migration notes, and rehearse changes on separate data before deploying to the same Worker and bindings.

See the [EmDash upgrade guide](https://docs.emdashcms.com/deployment/updating/) and [schema evolution guide](https://docs.emdashcms.com/deployment/schema-evolution/).

## Email sending

The `EMAIL` Worker binding sends transactional mail through Cloudflare Email Sending from `cms@centrix.ie`. EmDash’s first-party Cloudflare provider handles sign-in links, invitations and recovery. Check the selected provider under **Settings → Email** and use **Send test email** after signing in. When changing the sender, update `src/config/email.mjs` and the allowed sender in `wrangler.jsonc` together.

The contact form uses the `CONTACT_RECIPIENT` Worker secret for delivery and displays `hello@centrix.ie` as the public contact address. Without the secret, delivery defaults to `hello@centrix.ie`. Replies go to the visitor’s email address. Cloudflare rate limits submissions, and the local email binding simulates delivery during development.
