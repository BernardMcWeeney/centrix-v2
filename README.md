# Centrix v2

Centrix’s website runs on Astro 7 and EmDash 1.6 with Cloudflare Workers, D1 and R2. The site recreates the Centrix brand around cybersecurity and enterprise IT, with an editable homepage and the existing service, case study, insight and policy URLs.

## Run locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Astro. On first run, add `/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin` to that URL to load the Centrix content and sign in as the local development editor. The loopback development server uses local Workers storage.

## Edit the site

Open `/_emdash/admin`. The entry with slug `home` in Pages holds the homepage headline, image, calls to action and sections. Use **Edit mode** in the public site toolbar to edit supported fields on the page. The Home sections field in the admin lets editors reorder the platform list, cards, image-and-text section and call to action.

Articles are under Insights. Keep each article’s publication date in `YYYY-MM-DD` format for the archive and RSS. The SEO panel overrides the imported search title, description and share image defaults. Use **Menus → Service catalogue** to edit the service links in the mega menu and directory. Keep the practice overview URLs as the parent links. Give a child link the `specialist` CSS class to place it under the practice’s expandable list. A signed preview lets editors review draft changes before publishing.

## Deploy to Cloudflare

```sh
npm run typecheck
npm run build
npx wrangler deploy --dry-run
```

Wrangler deploys the `centrix-v2` Worker with its own D1 database, R2 media bucket and KV session namespace. Use `npm run deploy` for code releases. Set `SITE_URL` at build time when the intended canonical origin differs from `https://centrix.ie`. Set `EMDASH_SITE_URL` for the hostname where editors register passkeys and sign in.

The [staging site](https://centrix-v2.greenberry.workers.dev/) is public and uses EmDash’s staging `noindex` setting. Open `/_emdash/admin` and complete the EmDash setup wizard to register the site owner’s passkey. The first person to complete the wizard becomes the administrator. The deployed database already has the Centrix content. When the public domain is ready, select **Go live** in Settings → General and submit `/sitemap.xml` in Search Console. The previous sitemap URLs redirect to that sitemap, and `/rss.xml` still serves the feed.

## Maintain EmDash

- `src/live.config.ts` registers the native EmDash live collection. `src/worker.ts` delegates requests and scheduled publishing to the EmDash Cloudflare adapter. Centrix templates and blocks live in `src/`.
- The first setup imports `seed/seed.json`. Use EmDash Admin or the CLI for edits and schema changes on a deployed site. Bring schema changes back into the seed for fresh environments and regenerate types with `npx emdash types --url <cms-url>`.
- Keep `emdash` and `@emdash-cms/cloudflare` at the same exact version. Start with `npx upgrade-emdash@latest --dry-run`. Review the upstream upgrade work order and migration notes, and rehearse changes on separate data before deploying to the same Worker and bindings.

See the [EmDash upgrade guide](https://docs.emdashcms.com/deployment/updating/) and [schema evolution guide](https://docs.emdashcms.com/deployment/schema-evolution/).

## Email sending

The `EMAIL` Worker binding sends transactional mail through Cloudflare Email Sending from `cms@centrix.ie`. EmDash’s first-party Cloudflare provider handles sign-in links, invitations and recovery. Check the selected provider under **Settings → Email** and use **Send test email** after signing in. When changing the sender, update `src/config/email.mjs` and the allowed sender in `wrangler.jsonc` together.

The contact form sends enquiries to `hello@centrix.ie` and sets Reply-To to the visitor’s email. Cloudflare rate limits form submissions. The Worker’s local email binding is simulated during local development. Incoming Centrix mail uses Microsoft 365.
