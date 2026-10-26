import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Post, catLabel, fmtDate, readingTime } from "./api";

export const CatChip = ({ c }: { c: string }) => {
  const { language } = useLanguage();
  return <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">{catLabel(c, language)}</span>;
};

const Cover = ({ p, className }: { p: Post; className: string }) =>
  p.cover_image_url ? <img src={p.cover_image_url} alt={p.title} loading="lazy" className={`${className} object-cover`} />
    : <div className={`${className} grid place-items-center bg-muted text-muted-foreground`}><ImageIcon /></div>;

const PostCard = ({ p, featured = false }: { p: Post; featured?: boolean }) => {
  const { language } = useLanguage();
  return (
    <Link to={`/blog/${p.slug}`} className={`group overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary ${featured ? "grid lg:grid-cols-2" : "flex flex-col"}`}>
      <Cover p={p} className={featured ? "aspect-[16/10] h-full w-full" : "aspect-[16/10] w-full"} />
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        <div><CatChip c={p.category} /></div>
        <h3 className={`mt-4 font-display font-bold uppercase leading-tight group-hover:text-primary ${featured ? "text-3xl sm:text-4xl" : "text-xl"}`}>{p.title}</h3>
        {p.excerpt && <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>}
        <p className="mt-auto pt-5 font-mono text-[11px] uppercase text-muted-foreground">{fmtDate(p.published_at, language)} · {readingTime(p.content)}</p>
      </div>
    </Link>
  );
};
export default PostCard;
