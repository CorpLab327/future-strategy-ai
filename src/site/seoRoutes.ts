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
    title: "AI Robot OEM & ODM | Corporate Lab",
    description: "Your robot idea, built — engineering, AI software, supply chain and mass production from one team.",
    image: oemCover.url,
  },
  "/robots": {
    title: "From idea to market | Corporate Lab",
    description: "How we take a robot from an idea to a sketch, a prototype, mass production and the market.",
    image: robotsShare.url,
  },
  "/technology": {
    title: "Core Technology | Corporate Lab",
    description: "Robot control, communication, integrated joints and skeletal structure for your OEM/ODM project.",
    image: oemCover.url,
  },
  "/about": {
    title: "About Corporate Lab | Engineers first. Robots that ship.",
    description: "Corporate Lab is a Hong Kong robotics company. We design, build and manufacture AI robots for venues and for brands that want a robot of their own.",
    image: oemCover.url,
  },
  "/blog": {
    title: "Blog – Robot Arena & Robotics Insights | Corporate Lab",
    description: "Insights on robot arenas, venues, robotics engineering and AI from the team behind GANKER and GEIO.",
    image: oemCover.url,
  },
  "/contact": {
    title: "Contact – Start Your Robot Project | Corporate Lab",
    description: "Start an OEM/ODM robot project with the team behind GANKER and GEIO.",
    image: oemCover.url,
  },
  "/privacy": {
    title: "Privacy Policy | Corporate Lab",
    description: "How Corporate Lab handles your personal data.",
    image: oemCover.url,
  },
};
