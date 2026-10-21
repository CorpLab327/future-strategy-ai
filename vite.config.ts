import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { SEO_ROUTES } from "./src/site/seoRoutes";

const SITE = "https://www.corporatelab.io";
const STATIC_ROUTES = ["/", "/robots", "/technology", "/about", "/blog", "/contact", "/privacy"];
const CATEGORIES = ["Robot Arena", "Venue Insights", "Robotics Engineering", "AI & Software", "Case Studies", "Company News"];
const catSlug = (c: string) => c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type FeedPost = { title: string; slug: string; excerpt: string | null; category: string; published_at: string; updated_at: string };

/** Emits sitemap.xml and rss.xml at build time, including posts published at that moment. */
const blogFeeds = (env: Record<string, string>): Plugin => ({
  name: "blog-feeds",
  apply: "build",
  async generateBundle() {
    let posts: FeedPost[] = [];
    try {
      const url = `${env.VITE_SUPABASE_URL}/rest/v1/posts?select=title,slug,excerpt,category,published_at,updated_at&status=eq.published&published_at=lte.${new Date().toISOString()}&order=published_at.desc`;
      const res = await fetch(url, { headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_PUBLISHABLE_KEY}` } });
      if (res.ok) posts = (await res.json()) as FeedPost[];
    } catch { /* build continues without posts */ }

    const buildDate = new Date().toISOString().slice(0, 10);
    const catsWithPosts = new Set(posts.map((p) => p.category));
    const urls = [
      ...STATIC_ROUTES.map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${buildDate}</lastmod></url>`),
      ...CATEGORIES.filter((c) => catsWithPosts.has(c)).map((c) => `  <url><loc>${SITE}/blog/category/${catSlug(c)}</loc></url>`),
      ...posts.map((p) => `  <url><loc>${SITE}/blog/${p.slug}</loc><lastmod>${p.updated_at.slice(0, 10)}</lastmod></url>`),
    ];
    this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n` });

    const items = posts.map((p) => `    <item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.slug}</link><guid>${SITE}/blog/${p.slug}</guid><pubDate>${new Date(p.published_at).toUTCString()}</pubDate><description>${esc(p.excerpt ?? "")}</description></item>`);
    this.emitFile({ type: "asset", fileName: "rss.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Corporate Lab Blog</title>\n    <link>${SITE}/blog</link>\n    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>\n    <description>Robotics engineering, OEM/ODM and AI.</description>\n    <language>en</language>\n${items.join("\n")}\n  </channel>\n</rss>\n` });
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
      if (route === "/") continue;
      const url = `${SITE}${route}`;
      const img = meta.image.startsWith("http") ? meta.image : `${SITE}${meta.image}`;
      let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
      html = setMeta(html, "name", "description", meta.description);
      html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
      html = setMeta(html, "property", "og:title", meta.title);
      html = setMeta(html, "property", "og:description", meta.description);
      html = setMeta(html, "property", "og:url", url);
      html = setMeta(html, "property", "og:image", img);
      html = setMeta(html, "name", "twitter:title", meta.title);
      html = setMeta(html, "name", "twitter:description", meta.description);
      html = setMeta(html, "name", "twitter:image", img);
      const dir = path.join(dist, route);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), html);
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), mode === "development" && componentTagger(), blogFeeds(env), staticRouteHeads()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
