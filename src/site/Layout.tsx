import { ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Languages, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { SITE_ORIGIN } from "@/site/seoRoutes";
import { useLanguage } from "@/contexts/LanguageContext";
import { useT } from "./i18n";
import oemCover from "@/assets/oem-blueprint-cover.jpg.asset.json";

export const ORG_LD = {
  "@type": "Organization",
  name: "Corporate Lab",
  url: "https://www.corporatelab.io",
  logo: `${SITE_ORIGIN}/favicon.png`,
  description: "Corporate Lab designs, engineers and manufactures custom AI robots for brands and venues — OEM/ODM from concept and prototype to mass production.",
  email: "info@corporatelab.io",
};

const Nav = () => {
  const t = useT();
  const { toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links: [string, string][] = [
    ["/robots", t("Robots", "機械人")],
    ["/technology", t("Technology", "核心技術")],
    ["/about", t("About", "關於我們")],
    ["/blog", t("Blog", "文章")],
    ["/contact", t("Contact", "聯絡")],
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl transition-colors duration-300 ${pathname === "/" && !scrolled && !open ? "nav-over-hero" : ""}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" onClick={(e) => { if (pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }} className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
          Corporate <span className="text-primary">Lab</span>
        </Link>
        <div className="hidden items-center gap-6 xl:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `text-sm transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              {label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={toggleLanguage} aria-label="Switch language" className="font-mono text-xs">
            <Languages />{t("繁中", "EN")}
          </Button>
          <Button asChild size="sm" className="hidden rounded-full sm:inline-flex">
            <Link to="/contact?type=odm">{t("Start your project", "開展你的項目")}<ArrowRight /></Link>
          </Button>
          <button className="p-2 text-foreground xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-5 py-4 xl:hidden">
          {links.map(([to, label]) => (
            <Link key={to} to={to} className="block border-b border-border/50 py-3 text-sm text-foreground">{label}</Link>
          ))}
          <Button asChild className="mt-4 w-full rounded-full">
            <Link to="/contact?type=odm">{t("Start your project", "開展你的項目")}</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

const Footer = () => {
  const t = useT();
  return (
    <footer className="border-t border-border bg-card px-5 py-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold uppercase">Corporate <span className="text-primary">Lab</span></p>
          <a href="mailto:info@corporatelab.io" className="mt-4 inline-block text-sm text-primary">info@corporatelab.io</a>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <Link to="/robots" className="hover:text-foreground">{t("Robots", "機械人")}</Link>
          <Link to="/technology" className="hover:text-foreground">{t("Technology", "核心技術")}</Link>
          <Link to="/about" className="hover:text-foreground">{t("About", "關於我們")}</Link>
          <Link to="/blog" className="hover:text-foreground">{t("Blog", "文章")}</Link>
          <Link to="/contact" className="hover:text-foreground">{t("Contact", "聯絡")}</Link>
        </div>
        <p className="text-sm text-muted-foreground">{t("Detailed IP schedules, certifications and factory audits available under NDA.", "詳細知識產權清單、認證及工廠審核報告，可於簽署保密協議後提供。")}</p>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} {t("Corporate Lab operates under Suenos Group Limited.", "Corporate Lab 由 Suenos Group Limited 營運。")}</span>
        <Link to="/privacy" className="hover:text-foreground">{t("Privacy policy", "私隱政策")}</Link>
      </div>
    </footer>
  );
};

interface PageProps { title: string; description: string; path: string; children: ReactNode; jsonLd?: object[]; image?: string; className?: string; type?: string; noindex?: boolean; noCanonical?: boolean; }

const setTag = (attr: "name" | "property", key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = content;
};

const Page = ({ title, description, path, children, jsonLd = [], image = oemCover.url, className = "", type = "website", noindex = false, noCanonical = false }: PageProps) => {
  useEffect(() => {
    const img = image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`;
    setTag("property", "og:image", img);
    if (noCanonical) {
      document.querySelector('meta[property="og:url"]')?.remove();
    } else {
      setTag("property", "og:url", `${SITE_ORIGIN}${path}`);
    }
    setTag("name", "twitter:card", "summary_large_image");
    setTag("name", "twitter:title", title);
    setTag("name", "twitter:description", description);
    setTag("name", "twitter:image", img);
    setTag("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
  }, [image, path, title, description, noindex, noCanonical]);
  return (
    <div className={`min-h-screen bg-background text-foreground ${className}`}>
      <SEOHead title={title} description={description} path={path} type={type} noCanonical={noCanonical} jsonLd={{ "@context": "https://schema.org", "@graph": [ORG_LD, ...jsonLd] }} />
      <Nav />
      <main className={path === "/" ? "" : "pt-16"}>{children}</main>
      <Footer />
    </div>
  );
};

export default Page;
