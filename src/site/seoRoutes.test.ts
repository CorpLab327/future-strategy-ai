import { describe, expect, it } from "vitest";
import { createSitemap, INDEXABLE_ROUTES, ORG_LD, SITE_ORIGIN, WEBSITE_LD } from "./seoRoutes";

describe("production search identity", () => {
  it("uses the approved production host for the company and current logo", () => {
    expect(SITE_ORIGIN).toBe("https://www.corporatelab.io");
    expect(ORG_LD.logo).toBe("https://www.corporatelab.io/favicon.png");
    expect(WEBSITE_LD.publisher["@id"]).toBe(ORG_LD["@id"]);
  });

  it("includes current public pages but not the removed blog or robot redirect", () => {
    expect(INDEXABLE_ROUTES).toEqual(["/", "/technology", "/about", "/contact", "/privacy", "/robot-oem-manufacturing", "/robot-odm-development", "/book-tour"]);
    const sitemap = createSitemap();
    expect(sitemap).not.toContain("/robots");
    expect(sitemap).not.toContain("/blog");
    expect(sitemap).not.toContain("<lastmod>");
    expect(sitemap.match(/<loc>/g)).toHaveLength(8);
  });
});