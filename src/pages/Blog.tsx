import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import Page from "@/site/Layout";
import { SEO_ROUTES } from "@/site/seoRoutes";
import { useT } from "@/site/i18n";
import { PageHero } from "@/site/blocks";
import { Button } from "@/components/ui/button";
import PostCard from "@/blog/PostCard";
import { CATEGORIES, PAGE_SIZE, catFromSlug, catLabel, catSlug, listPublished } from "@/blog/api";
import { useLanguage } from "@/contexts/LanguageContext";

const Blog = () => {
  const t = useT();
  const { language } = useLanguage();
  const { category: cs } = useParams();
  const category = catFromSlug(cs);
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const search = params.get("q") ?? "";
  const [term, setTerm] = useState(search);
  useEffect(() => setTerm(search), [search]);

  const { data, isLoading } = useQuery({ queryKey: ["posts", category, search, page, language], queryFn: () => listPublished({ category, search, page, lang: language }) });
  const pages = Math.max(1, Math.ceil((data?.count ?? 0) / PAGE_SIZE));
  const posts = data?.posts ?? [];
  const showFeatured = page === 1 && !search && posts.length > 0;
  const [featured, ...rest] = showFeatured ? posts : [undefined, ...posts];

  const go = (p: number) => { const n = new URLSearchParams(params); n.set("page", String(p)); setParams(n); window.scrollTo({ top: 0 }); };
  const path = category ? `/blog/category/${catSlug(category)}` : "/blog";
  const chip = (active: boolean) => `rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`;

  return (
    <Page title={category ? `${catLabel(category, language)} | Corporate Lab Blog` : t(SEO_ROUTES["/blog"].title, "文章－機械人競技場及機械人洞察｜Corporate Lab")}
      description={category ? `${catLabel(category, language)} articles from Corporate Lab.` : t(SEO_ROUTES["/blog"].description, "Corporate Lab 團隊分享機械人工程、AI，以及如何把度身訂造機械人由構想帶到市場的洞察。")} path={path}>
      <PageHero eyebrow={t("Blog", "文章")} title={category ? catLabel(category, language) : t("INSIGHTS FROM THE INSIDERS", "來自行業內的洞察")} />
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <Link to="/blog" className={chip(!category)}>{t("All", "全部")}</Link>
              {CATEGORIES.map((c) => <Link key={c} to={`/blog/category/${catSlug(c)}`} className={chip(category === c)}>{catLabel(c, language)}</Link>)}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); const n = new URLSearchParams(); if (term.trim()) n.set("q", term.trim()); setParams(n); }} className="relative w-full lg:w-72">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder={t("Search posts", "搜尋文章")} aria-label={t("Search posts", "搜尋文章")} className="w-full rounded-full border border-input bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </form>
          </div>

          {isLoading ? <p className="text-muted-foreground">{t("Loading…", "載入中…")}</p>
            : posts.length === 0 ? <p className="rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">{t("No posts yet — check back soon.", "暫未有文章，敬請期待。")}</p>
            : <>
              {featured && <div className="mb-6"><PostCard p={featured} featured /></div>}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rest.map((p) => p && <PostCard key={p.id} p={p} />)}</div>
            </>}

          {pages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-3">
              <Button variant="outline" className="rounded-full" disabled={page <= 1} onClick={() => go(page - 1)}>{t("Previous", "上一頁")}</Button>
              <span className="font-mono text-sm text-muted-foreground">{page} / {pages}</span>
              <Button variant="outline" className="rounded-full" disabled={page >= pages} onClick={() => go(page + 1)}>{t("Next", "下一頁")}</Button>
            </div>
          )}
        </div>
      </section>
    </Page>
  );
};
export default Blog;
