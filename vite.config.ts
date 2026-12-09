import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { SEO_ROUTES, SITE_ORIGIN, ORG_LD, WEBSITE_LD, createSitemap } from "./src/site/seoRoutes";

import { SERVICES_LD } from "./src/site/servicesData";

const SITE = SITE_ORIGIN;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Emits sitemap.xml at build time from the static route list. */
const sitemap = (): Plugin => ({
  name: "sitemap",
  apply: "build",
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "sitemap.xml", source: createSitemap() });
  },
});

/**
 * Emits dist/<route>/index.html for each public static route, with that route's
 * title, description, canonical and og/twitter tags swapped into the built HTML,
 * so crawlers and link previews see per-route heads without SSR.
 * Body content is untouched — React remains the only content source.
 */
const staticRouteHeads = (): Plugin => ({
  name: "static-route-heads",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist");
    const templatePath = path.join(dist, "index.html");
    if (!fs.existsSync(templatePath)) return;
    const template = fs.readFileSync(templatePath, "utf8");
    const setMeta = (html: string, attr: string, key: string, value: string) =>
      html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`);
    for (const [route, meta] of Object.entries(SEO_ROUTES)) {
      const url = `${SITE}${route}`;
      const img = meta.image.startsWith("http") ? meta.image : `${SITE}${meta.image}`;
      let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
      html = setMeta(html, "name", "description", meta.description);
      html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
      html = setMeta(html, "property", "og:title", meta.title);
      html = setMeta(html, "property", "og:description", meta.description);
      html = setMeta(html, "property", "og:url", url);
      html = setMeta(html, "property", "og:image", img);
      html = setMeta(html, "property", "og:image:alt", meta.imageAlt ?? "");
      html = setMeta(html, "name", "twitter:image:alt", meta.imageAlt ?? "");
      html = setMeta(html, "name", "twitter:title", meta.title);
      html = setMeta(html, "name", "twitter:description", meta.description);
      html = setMeta(html, "name", "twitter:image", img);
      html = html.replace(/<script type="application\/ld\+json" data-brand-ld>[\s\S]*?<\/script>/, `<script type="application/ld+json" data-brand-ld>${JSON.stringify({ "@context": "https://schema.org", "@graph": [ORG_LD, WEBSITE_LD, ...SERVICES_LD] })}</script>`);
      const dir = path.join(dist, route);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), html);
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), sitemap(), staticRouteHeads()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
