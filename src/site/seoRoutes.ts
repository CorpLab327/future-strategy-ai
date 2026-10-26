import oemCover from "../assets/oem-blueprint-cover.jpg.asset.json";
import robotsShare from "../assets/oem/factory-p1661.jpg.asset.json";

/** Canonical production origin — never derive URLs from window.location. */
export const SITE_ORIGIN = "https://www.corporatelab.io";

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
  "/robots": {
    title: "From idea to market | Corporate Lab",
    description: "See how Corporate Lab turns a robot idea into a sketch, a prototype and a mass-produced product ready for the market.",
    image: robotsShare.url,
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
  "/blog": {
    title: "Blog – Robotics Insights | Corporate Lab",
    description: "Insights on robotics engineering, AI and bringing custom robots from idea to market, from the Corporate Lab team.",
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
