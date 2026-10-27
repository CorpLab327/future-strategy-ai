import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  const t = useT();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Page
      title={t("Page not found | Corporate Lab", "找不到頁面｜Corporate Lab")}
      description={t("The page you are looking for does not exist.", "你尋找的頁面不存在。")}
      path={location.pathname}
      noindex
      noCanonical
    >
      <section className="flex min-h-[70vh] items-center px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-primary">404</p>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{t("This page doesn't exist.", "此頁面不存在。")}</h1>
          <p className="mt-4 text-muted-foreground">
            {t("The link may be outdated or the page may have moved. Try one of these instead.", "連結可能已過期或頁面已搬遷。你可以前往以下頁面。")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="rounded-full"><Link to="/">{t("Home", "首頁")}</Link></Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/technology">{t("Technology", "核心技術")}</Link></Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/contact">{t("Contact", "聯絡")}</Link></Button>
          </div>
        </div>
      </section>
    </Page>
  );
};

export default NotFound;
