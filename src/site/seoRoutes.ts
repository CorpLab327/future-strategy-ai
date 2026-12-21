import oemCover from "../assets/oem-blueprint-cover.jpg.asset.json";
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
  description: "Corporate Lab designs, engineers and manufactures robots, physical AI devices and smart hardware — OEM/ODM from concept and prototype to mass production.",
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
    title: "AI Robot, Physical AI & Smart Hardware OEM / ODM | Corporate Lab",
    description: "Corporate Lab designs and builds AI robots, physical AI devices and smart hardware with integrated hardware and software development, in-house prototyping and OEM/ODM manufacturing.",
    image: oemCover.url,
  },
  "/technology": {
    title: "Robotics, Physical AI & Hardware Technology | Corporate Lab",
    description: "Explore the core technology behind our robots, physical AI devices and smart hardware: control, communication, integrated joints and structure, from concept to prototype and production.",
    image: oemCover.url,
  },
  "/about": {
    title: "About Corporate Lab | Robotics, Physical AI & Smart Hardware",
    description: "Meet Corporate Lab, an OEM/ODM company for robotics, physical AI and smart hardware. Discover our engineering approach, mission and capabilities for bringing products from idea to production.",
    image: oemCover.url,
  },
  "/contact": {
    title: "Contact Corporate Lab | Robotics, Physical AI & Hardware Enquiries",
    description: "Discuss your robotics, physical AI or smart hardware project with Corporate Lab. Enquire about OEM/ODM design, engineering, prototypes and production, and request a project quote.",
    image: oemCover.url,
  },
  "/privacy": {
    title: "Privacy Policy | Corporate Lab",
    description: "Read Corporate Lab's privacy policy to understand how personal information submitted through our website is collected, used and protected, and how to contact us.",
    image: oemCover.url,
  },
  "/robot-oem-manufacturing": {
    title: "Robot OEM Supplier & AI Robot Production | Corporate Lab",
    description: "Robot OEM supplier combining robotics engineering, validation, pilot runs and robot manufacturing on our own line for your existing design. First run from 50 units.",
    image: factory.url,
  },
  "/robot-odm-development": {
    title: "Robot ODM Manufacturer & Custom AI Robots | Corporate Lab",
    description: "Robot ODM manufacturer for custom AI robots: robotics engineering, AI software and prototypes built for manufacturing. First working prototype from USD 78,000.",
    image: skeleton.url,
  },
  "/book-tour": {
    title: "Book a Tour of Our Shenzhen R&D Center | Corporate Lab",
    description: "Book a visit to Corporate Lab's Shenzhen R&D Center. Tours run Monday to Friday, 11am to 5pm, except public holidays in China. Choose your date and time online.",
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
