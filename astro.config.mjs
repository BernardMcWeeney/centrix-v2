import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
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
    build: {
      // Serve the small public stylesheets with the HTML and keep the CMS bundle cacheable.
      assetsInlineLimit: (path, content) => path.endsWith(".css") ? content.length <= 18 * 1024 : undefined,
    },
    plugins: [tailwindcss()],
    ssr: { optimizeDeps: { include: ["astro-iconset/components"] } },
  },
  integrations: [
    react(),
    icon({ include: { ph: [
      "shield-check", "cloud", "share-network", "sparkle", "file-text", "briefcase", "map-pin", "envelope",
      "list", "x", "caret-down", "caret-left", "caret-right", "play-fill", "pause-fill", "arrow-right", "magnifying-glass", "star-fill", "check-circle",
      "devices", "hard-drives", "wifi-high", "clipboard-text", "video-camera", "wrench", "lifebuoy", "lock-key", "book-open",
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
      weights: ["100 900"],
      styles: ["normal", "italic"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
