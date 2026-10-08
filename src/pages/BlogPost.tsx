import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Facebook, Linkedin, Link2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import Page from "@/site/Layout";
import { useT } from "@/site/i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Markdown, { extractToc } from "@/blog/Markdown";
import PostCard, { CatChip } from "@/blog/PostCard";
import { catSlug, fmtDate, getPostBySlug, isArenaCat, readingTime, relatedPosts } from "@/blog/api";

const BlogPost = () => {
  const t = useT();
  const { language } = useLanguage();
  const { slug = "" } = useParams();
  const { data: post, isLoading } = useQuery({ queryKey: ["post", slug], queryFn: () => getPostBySlug(slug) });
  const { data: related = [] } = useQuery({ queryKey: ["related", post?.id], queryFn: () => relatedPosts(post!), enabled: !!post });

  if (isLoading) return <Page title="Corporate Lab Blog" description="" path={`/blog/${slug}`}><p className="px-5 py-32 text-center text-muted-foreground">{t("Loading…", "載入中…")}</p></Page>;
  if (!post) return (
    <Page title="Post not found | Corporate Lab" description="" path={`/blog/${slug}`}>
      <div className="px-5 py-32 text-center"><h1 className="font-display text-4xl font-bold uppercase">{t("Post not found", "找不到文章")}</h1><Button asChild className="mt-6 rounded-full"><Link to="/blog">{t("Back to blog", "返回文章列表")}</Link></Button></div>
    </Page>
  );

  const url = `https://www.corporatelab.io/blog/${post.slug}`;
  const toc = extractToc(post.content);
  const enc = encodeURIComponent(url);
  const arena = isArenaCat(post.category);
  const ld = { "@type": "Article", headline: post.title, description: post.seo_description ?? post.excerpt ?? "", image: post.cover_image_url ?? undefined, datePublished: post.published_at ?? undefined, dateModified: post.updated_at, author: post.author ? { "@type": "Person", name: post.author.name } : undefined, mainEntityOfPage: url, publisher: { "@type": "Organization", name: "Corporate Lab" } };

  return (
    <Page title={post.seo_title || `${post.title} | Corporate Lab`} description={post.seo_description || post.excerpt || ""} path={`/blog/${post.slug}`} image={post.cover_image_url ?? undefined} type="article" jsonLd={[ld]}>
      <article className="px-5 pb-16 pt-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} />{t("All posts", "所有文章")}</Link>
          <div className="mt-8"><Link to={`/blog/category/${catSlug(post.category)}`}><CatChip c={post.category} /></Link></div>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] sm:text-6xl">{post.title}</h1>
          <div className="mt-8 flex items-center gap-4">
            {post.author?.avatar_url ? <img src={post.author.avatar_url} alt={post.author.name} className="h-12 w-12 rounded-full object-cover" />
              : <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 font-display text-lg font-bold text-primary">{post.author?.name?.[0] ?? "C"}</span>}
            <div>
              <p className="font-medium">{post.author?.name ?? "Corporate Lab"}{post.author?.role && <span className="text-muted-foreground"> · {post.author.role}</span>}</p>
              <p className="font-mono text-xs uppercase text-muted-foreground">{fmtDate(post.published_at, language)} · {readingTime(post.content)}</p>
            </div>
          </div>
        </div>
        {post.cover_image_url && <img src={post.cover_image_url} alt={post.title} className="mx-auto mt-10 aspect-[16/9] w-full max-w-6xl rounded-3xl object-cover" />}

        <div className={`mx-auto mt-12 grid max-w-6xl gap-12 ${toc.length >= 4 ? "lg:grid-cols-[220px_1fr]" : ""}`}>
          {toc.length >= 4 && (
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">{t("Contents", "目錄")}</p>
              <nav className="mt-4 space-y-2 border-l border-border text-sm">
                {toc.map((h) => <a key={h.id} href={`#${h.id}`} className={`block text-muted-foreground hover:text-foreground ${h.level === 3 ? "pl-7" : "pl-4"}`}>{h.text}</a>)}
              </nav>
            </aside>
          )}
          <div className={`min-w-0 ${toc.length >= 4 ? "" : "mx-auto max-w-3xl"}`}>
            <Markdown content={post.content} />
            {post.tags.length > 0 && <div className="mt-10 flex flex-wrap gap-2">{post.tags.map((tg) => <span key={tg} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">#{tg}</span>)}</div>}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="mr-2 font-mono text-xs uppercase text-muted-foreground">{t("Share", "分享")}</span>
              <Button asChild variant="outline" size="icon" className="rounded-full"><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a></Button>
              <Button asChild variant="outline" size="icon" className="rounded-full"><a href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a></Button>
              <Button asChild variant="outline" size="icon" className="rounded-full"><a href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a></Button>
              <Button variant="outline" size="icon" className="rounded-full" aria-label={t("Copy link", "複製連結")} onClick={() => navigator.clipboard.writeText(url).then(() => toast.success(t("Link copied", "已複製連結")))}><Link2 /></Button>
            </div>
          </div>
        </div>

        <div className={`mx-auto mt-16 flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center sm:p-10 ${arena ? "bg-primary text-primary-foreground" : "theme-oem bg-primary text-primary-foreground"}`}>
          <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">{arena ? t("Bring the battlefield to your venue", "把戰場帶到你的場地") : t("Building your own robot?", "想打造自己的機械人？")}</h2>
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to={arena ? "/contact?type=arena-standard" : "/oem-odm#discovery"}>{arena ? t("Get an arena quote", "索取競技場報價") : t("Book an OEM/ODM discovery call", "預約 OEM／ODM 初步洽談")}<ArrowRight /></Link>
          </Button>
        </div>
      </article>

      {related.length > 0 && (
        <section className="px-5 pb-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 font-display text-3xl font-bold uppercase">{t("Related posts", "相關文章")}</h2>
            <div className="grid gap-6 md:grid-cols-3">{related.map((p) => <PostCard key={p.id} p={p} />)}</div>
          </div>
        </section>
      )}
    </Page>
  );
};
export default BlogPost;
