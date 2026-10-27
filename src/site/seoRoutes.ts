import oemCover from "../assets/oem-blueprint-cover.jpg.asset.json";

/** Canonical production origin — never derive URLs from window.location. */
export const SITE_ORIGIN = "https://www.corporatelab.io";

/** Shared branding for static HTML and the rendered page. */
export const ORG_LD = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Corporate Lab",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/favicon.png`,
  description: "Corporate Lab designs, engineers and manufactures custom AI robots — OEM/ODM from concept and prototype to mass production.",
  email: "info@corporatelab.io",
};

export const WEBSITE_LD = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  name: "Corporate Lab",
  url: `${SITE_ORIGIN}/`,
  publisher: { "@id": ORG_LD["@id"] },
};

export interface SeoRoute {
  title: string;
  description: string;
  image: string;
}

/**
 * Single source of truth for each public static route's English metadata.
 * Pages pass these values to <Page> (with the Chinese translation via t()),
 * and the build plugin in vite.config.ts emits dist/<route>/index.html
 * with the same values so crawlers and link previews see per-route heads.
 */
export const SEO_ROUTES: Record<string, SeoRoute> = {
  "/": {
    title: "AI Robot OEM & ODM Manufacturer | Corporate Lab",
    description: "AI robot OEM/ODM manufacturer. Corporate Lab designs, engineers and builds custom robots — robotics engineering, AI software, prototypes and mass production.",
    image: oemCover.url,
  },
  "/technology": {
    title: "Robotics Engineering & AI Technology | Corporate Lab",
    description: "Robotics engineering and AI by Corporate Lab: robot control, communication, integrated joints and skeletal structure — hire us for one module or a full robot.",
    image: oemCover.url,
  },
  "/about": {
    title: "About Corporate Lab | Engineers first. Robots that ship.",
    description: "Corporate Lab designs, engineers and manufactures custom AI robots. Our OEM/ODM team takes projects from concept and prototype to mass production.",
    image: oemCover.url,
  },
  "/contact": {
    title: "Contact – Start Your Robot Project | Corporate Lab",
    description: "Tell us about your robot idea — Corporate Lab handles design, engineering and manufacturing as your OEM/ODM partner.",
    image: oemCover.url,
  },
  "/privacy": {
    title: "Privacy Policy | Corporate Lab",
    description: "How Corporate Lab handles your personal data.",
    image: oemCover.url,
  },
};

/** Only actual indexable pages; redirects and deleted pages are excluded. */
export const INDEXABLE_ROUTES = Object.keys(SEO_ROUTES);

export const createSitemap = () => {
  const urls = INDEXABLE_ROUTES.map((route) => `  <url><loc>${SITE_ORIGIN}${route}</loc></url>`);
  // Omit lastmod until authoritative page-specific content dates are available.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
};
