import { ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, CalendarCheck, ChevronDown, Languages, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import { SITE_ORIGIN, ORG_LD, WEBSITE_LD } from "@/site/seoRoutes";
import { useLanguage } from "@/contexts/LanguageContext";
import { useT } from "./i18n";
import oemCover from "@/assets/oem-blueprint-cover.jpg.asset.json";

export { ORG_LD } from "@/site/seoRoutes";

const Nav = () => {
  const t = useT();
  const { toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links: [string, string][] = [
    ["/", t("Home", "首頁")],
    ["/technology", t("Technology", "核心技術")],
    ["/about", t("About", "關於我們")],
    ["/contact", t("Contact", "聯絡")],
  ];
  const techLinks: [string, string][] = [["/robot-oem-manufacturing", "OEM"], ["/robot-odm-development", "ODM"]];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl transition-colors duration-300 ${pathname === "/" && !scrolled && !open ? "nav-over-hero" : ""}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" onClick={(e) => { if (pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }} className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
          Corporate <span className="text-primary">Lab</span>
        </Link>
        <div className="hidden items-center gap-6 xl:flex">
          {links.map(([to, label]) => {
            const link = (
              <NavLink key={to} to={to} aria-haspopup={to === "/technology" ? "menu" : undefined} className={({ isActive }) => `inline-flex items-center gap-1 text-sm transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                {label}{to === "/technology" && <ChevronDown size={14} aria-hidden className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
              </NavLink>
            );
            if (to !== "/technology") return link;
            return (
              <div key={to} className="group relative">
                {link}
                <div role="menu" aria-label={label} className="nav-submenu invisible absolute left-1/2 top-full z-50 w-40 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-border bg-popover py-1 shadow-card">
                    {techLinks.map(([sub, subLabel]) => (
                      <NavLink key={sub} to={sub} role="menuitem" className={({ isActive }) => `block px-4 py-2.5 text-sm transition-colors hover:bg-accent ${isActive ? "text-primary" : "text-popover-foreground"}`}>{subLabel}</NavLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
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
            <div key={to} className="border-b border-border/50">
              <Link to={to} className="block py-3 text-sm text-foreground">{label}</Link>
              {to === "/technology" && techLinks.map(([sub, subLabel]) => (
                <Link key={sub} to={sub} className="block py-2.5 pl-5 text-sm text-muted-foreground last:pb-4">{subLabel}</Link>
              ))}
            </div>
          ))}
          <Button asChild className="mt-4 w-full rounded-full">
            <Link to="/contact?type=odm">{t("Start your project", "開展你的項目")}</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

const TourCta = () => {
  const t = useT();
  return (
    <section aria-labelledby="tour-cta-title" className="border-t border-border px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <CalendarCheck className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div>
            <h2 id="tour-cta-title" className="font-display text-xl font-bold uppercase">{t("Book your tour to our Shenzhen R&D Center", "預約參觀我們的深圳研發中心")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("Monday to Friday, 11am–5pm, except public holidays in China.", "星期一至五上午 11 時至下午 5 時，中國公眾假期除外。")}</p>
          </div>
        </div>
        <Button asChild variant="outline" className="shrink-0 rounded-full">
          <Link to="/book-tour">{t("Book a tour", "預約參觀")}<ArrowRight /></Link>
        </Button>
      </div>
    </section>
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
          <Link to="/technology" className="hover:text-foreground">{t("Technology", "核心技術")}</Link>
          <Link to="/about" className="hover:text-foreground">{t("About", "關於我們")}</Link>
          <Link to="/contact" className="hover:text-foreground">{t("Contact", "聯絡")}</Link>
          <Link to="/robot-oem-manufacturing" className="hover:text-foreground">OEM</Link>
          <Link to="/robot-odm-development" className="hover:text-foreground">ODM</Link>
          <Link to="/book-tour" className="hover:text-foreground">{t("Book a tour", "預約參觀")}</Link>
        </div>
        <p className="text-sm text-muted-foreground">{t("Detailed IP schedules, certifications and factory audits available under NDA.", "詳細知識產權清單、認證及工廠審核報告，可於簽署保密協議後提供。")}</p>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} {t("Corporate Lab operates under Ventureport Ltd.", "Corporate Lab 由 Ventureport Ltd 營運。")}</span>
        <Link to="/privacy" className="hover:text-foreground">{t("Privacy policy", "私隱政策")}</Link>
      </div>
    </footer>
  );
};

interface PageProps { title: string; description: string; path: string; children: ReactNode; jsonLd?: object[]; image?: string; className?: string; type?: string; noindex?: boolean; noCanonical?: boolean; hideTourCta?: boolean; }

const setTag = (attr: "name" | "property", key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = content;
};

const Page = ({ title, description, path, children, jsonLd = [], image = oemCover.url, className = "", type = "website", noindex = false, noCanonical = false, hideTourCta = false }: PageProps) => {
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
      <SEOHead title={title} description={description} path={path} type={type} noCanonical={noCanonical} jsonLd={{ "@context": "https://schema.org", "@graph": [ORG_LD, WEBSITE_LD, ...jsonLd] }} />
      <Nav />
      <main className={path === "/" ? "" : "pt-16"}>{children}</main>
      {!hideTourCta && <TourCta />}
      <Footer />
    </div>
  );
};

export default Page;
