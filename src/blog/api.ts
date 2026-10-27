import { supabase } from "@/integrations/supabase/client";
import { withBlogCover } from "./covers";

export const CATEGORIES = ["Venue Insights", "Robotics Engineering", "AI & Software", "Case Studies", "Company News"] as const;
export type Category = (typeof CATEGORIES)[number];
/** Traditional Chinese labels for the stored English category names. */
export const CAT_ZH: Record<string, string> = {
  "Venue Insights": "場館洞察",
  "Robotics Engineering": "機械人工程",
  "AI & Software": "AI 與軟件",
  "Case Studies": "個案研究",
  "Company News": "公司動態",
};
export const catLabel = (c: string, lang: string) => (lang === "zh-HK" ? CAT_ZH[c] ?? c : c);
export const catSlug = (c: string) => c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const catFromSlug = (s?: string) => CATEGORIES.find((c) => catSlug(c) === s);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 90);
export const readingTime = (md: string) => `${Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 220))} min`;
export const isArenaCat = (c: string) => c === "Venue Insights";
export const fmtDate = (d?: string | null, lang = "en") => d ? new Date(d).toLocaleDateString(lang === "zh-HK" ? "zh-HK" : "en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

export interface Author { id: string; name: string; role: string | null; avatar_url: string | null; bio: string | null }
export interface Post {
  id: string; title: string; slug: string; excerpt: string | null; cover_image_url: string | null; content: string; category: string;
  tags: string[]; author_id: string | null; status: string; published_at: string | null; seo_title: string | null; seo_description: string | null; lang: string;
  created_at: string; updated_at: string; author?: Author | null;
}

const SELECT = "*, author:authors(*)";

export const PAGE_SIZE = 9;

/** Posts are stored per language; map the site language to the stored value. */
export const postLang = (lang?: string) => (lang === "zh-HK" ? "zh-Hant" : "en");

export async function listPublished({ category, search, page = 1, lang }: { category?: string; search?: string; page?: number; lang?: string }) {
  let q = supabase.from("posts").select(SELECT, { count: "exact" }).eq("status", "published").eq("lang", postLang(lang)).order("published_at", { ascending: false });
  if (category) q = q.eq("category", category);
  if (search) q = q.or(`title.ilike.%${search.replace(/[%,()]/g, "")}%,excerpt.ilike.%${search.replace(/[%,()]/g, "")}%`);
  const from = (page - 1) * PAGE_SIZE;
  const { data, count, error } = await q.range(from, from + PAGE_SIZE - 1);
  if (error) throw error;
  return { posts: ((data ?? []) as unknown as Post[]).map(withBlogCover), count: count ?? 0 };
}

export async function latestPublished(n = 3, lang?: string) {
  const { data } = await supabase.from("posts").select(SELECT).eq("status", "published").eq("lang", postLang(lang)).order("published_at", { ascending: false }).limit(n);
  return ((data ?? []) as unknown as Post[]).map(withBlogCover);
}

export async function getPostBySlug(slug: string) {
  const { data, error } = await supabase.from("posts").select(SELECT).eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data ? withBlogCover(data as unknown as Post) : null;
}

export async function relatedPosts(p: Post) {
  const { data } = await supabase.from("posts").select(SELECT).eq("status", "published").eq("lang", p.lang).eq("category", p.category).neq("id", p.id).order("published_at", { ascending: false }).limit(3);
  let list = (data ?? []) as unknown as Post[];
  if (list.length < 3) {
    const { data: more } = await supabase.from("posts").select(SELECT).eq("status", "published").eq("lang", p.lang).neq("id", p.id).neq("category", p.category).order("published_at", { ascending: false }).limit(3 - list.length);
    list = [...list, ...((more ?? []) as unknown as Post[])];
  }
  return list.map(withBlogCover);
}

/** Uploads to the private blog-images bucket and returns a long-lived signed URL. */
export async function uploadBlogImage(file: File) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("blog-images").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  const { data, error: e2 } = await supabase.storage.from("blog-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
  if (e2 || !data) throw e2 ?? new Error("No URL");
  return data.signedUrl;
}
