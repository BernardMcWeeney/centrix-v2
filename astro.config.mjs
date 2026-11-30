import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { cloudflareEmail } from "@emdash-cms/cloudflare/plugins";
import icon from "astro-iconset";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import { centrixInbox, centrixSender } from "./src/config/email.mjs";

export default defineConfig({
  site: process.env.SITE_URL || "https://centrix.ie",
  output: "server",
  adapter: cloudflare(),
  devToolbar: { enabled: false },
  vite: {
    ssr: { optimizeDeps: { include: ["astro-iconset/components"] } },
  },
  integrations: [
    react(),
    icon({ include: { ph: [
      "shield-check", "cloud", "share-network", "sparkle", "file-text", "briefcase", "map-pin", "envelope",
      "list", "x", "caret-down", "arrow-right", "magnifying-glass",
    ] } }),
    emdash({
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
      plugins: [cloudflareEmail({ from: centrixSender, replyTo: centrixInbox })],
    }),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: [400, 500, 600, 700, 800],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
