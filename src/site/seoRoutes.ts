import oemCover from "../assets/hardware-blueprints.png.asset.json";
import { HARDWARE_SHARE_ALT } from "./hardwareArt";
import factory from "../assets/oem/factory-p1661.jpg.asset.json";
import skeleton from "../assets/oem/oem-skeletal-structure.jpg.asset.json";

/** Canonical production origin — never derive URLs from window.location. */
export const SITE_ORIGIN = "https://www.corporatelab.io";

/** Shared branding for static HTML and the rendered page. */
export const ORG_LD = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Corporate Lab",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/favicon.png`,
  description: "Corporate Lab designs, engineers and manufactures robots, physical AI devices and smart products with embedded AI, from concept and prototype to production.",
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
  imageAlt?: string;
}

/**
 * Single source of truth for each public static route's English metadata.
 * Pages pass these values to <Page> (with the Chinese translation via t()),
 * and the build plugin in vite.config.ts emits dist/<route>/index.html
 * with the same values so crawlers and link previews see per-route heads.
 */
export const SEO_ROUTES: Record<string, SeoRoute> = {
  "/": {
    title: "Physical AI & Smart Hardware Development | Corporate Lab",
    description: "Corporate Lab designs, prototypes and manufactures robots, physical AI devices and smart products with embedded AI. First prototype from USD 78,000.",
    image: oemCover.url,
    imageAlt: HARDWARE_SHARE_ALT,
  },
  "/technology": {
    title: "Hardware, Firmware & On-Device AI Technology | Corporate Lab",
    description: "Explore Corporate Lab’s hardware, firmware and on-device AI technology, alongside robot motion and communication systems, from concept and prototype to production.",
    image: oemCover.url,
    imageAlt: HARDWARE_SHARE_ALT,
  },
  "/about": {
    title: "About Corporate Lab | AI Hardware Development Company",
    description: "Meet Corporate Lab’s AI hardware development team, designing, engineering and manufacturing robots, physical AI devices and smart products with embedded AI.",
    image: oemCover.url,
    imageAlt: HARDWARE_SHARE_ALT,
  },
  "/contact": {
    title: "Contact Corporate Lab | Hardware Project Enquiries",
    description: "Discuss robots, physical AI devices, smart products or individual modules with Corporate Lab. Enquire about hardware development, firmware, prototypes and manufacturing.",
    image: oemCover.url,
    imageAlt: HARDWARE_SHARE_ALT,
  },
  "/privacy": {
    title: "Privacy Policy | Corporate Lab",
    description: "Read Corporate Lab's privacy policy to understand how personal information submitted through our website is collected, used and protected, and how to contact us.",
    image: oemCover.url,
    imageAlt: HARDWARE_SHARE_ALT,
  },
  "/robot-oem-manufacturing": {
    title: "Robot OEM Supplier & AI Robot Production | Corporate Lab",
    description: "Robot OEM supplier combining robotics engineering, validation, pilot runs and robot manufacturing on our own line for your existing design. First run from 50 units.",
    image: factory.url,
    imageAlt: "Production line with workstations for assembly and quality control",
  },
  "/robot-odm-development": {
    title: "Robot ODM Manufacturer & Custom AI Robots | Corporate Lab",
    description: "Robot ODM manufacturer for custom AI robots: robotics engineering, AI software and prototypes built for manufacturing. First working prototype from USD 78,000.",
    image: skeleton.url,
    imageAlt: "Robot design studies showing the frame, proportions and articulated joints",
  },
};

/** Only actual indexable pages; redirects and deleted pages are excluded. */
export const INDEXABLE_ROUTES = Object.keys(SEO_ROUTES);

export const createSitemap = () => {
  const urls = INDEXABLE_ROUTES.map((route) => `  <url><loc>${SITE_ORIGIN}${route}</loc></url>`);
  // Omit lastmod until authoritative page-specific content dates are available.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
};
