# Centrix v2

This is the Centrix cybersecurity and enterprise IT website, built with Astro, EmDash and Cloudflare Workers. See README.md for local setup and deployment.

- Run `npm run dev`, `npm run typecheck` and `npm run build`.
- Public content routes are server-rendered. Keep published entries, signed previews and visual editing working through EmDash live content queries.
- `seed/seed.json` contains the starting schema, menus and public content. The running EmDash database owns editorial changes after setup.
- `emdash-env.d.ts` is generated from the CMS schema. Use the EmDash dev server to regenerate it.
- `src/pages/[...path].astro` and `src/utils/routes.ts` preserve the live URL structure. Keep those paths, sitemap entries and canonical URLs aligned.
- The homepage uses the Pages entry with slug `home`, selected published case studies and the Testimonials collection. Shared styles are in `src/styles/site.css`.
- Use `entry.id` for the URL slug and `entry.data.id` for the CMS entry ID. Render CMS image values with `Image` from `emdash/ui`.

The site and CLI guides are in `.agents/skills/`. Check the current [EmDash documentation](https://docs.emdashcms.com/) before changing CMS APIs or deployment configuration.
