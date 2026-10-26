import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import Markdown from "@/blog/Markdown";
import { CATEGORIES, slugify, uploadBlogImage } from "@/blog/api";

const toLocalInput = (iso?: string | null) => { if (!iso) return ""; const d = new Date(iso); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

const empty = { title: "", slug: "", excerpt: "", cover_image_url: "", content: "", category: "Robotics Engineering", tags: [] as string[], author_id: "", status: "draft", published_at: "", seo_title: "", seo_description: "" };

const Counter = ({ n, max }: { n: number; max: number }) => <span className={`font-mono text-[11px] ${n > max ? "text-destructive" : "text-muted-foreground"}`}>{n}/{max}</span>;

const AdminEditor = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const nav = useNavigate();
  const qc = useQueryClient();
  const [f, setF] = useState(empty);
  const [slugTouched, setSlugTouched] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const { data: authors = [] } = useQuery({ queryKey: ["authors"], queryFn: async () => (await supabase.from("authors").select("id, name").order("name")).data ?? [] });
  const { data: existing } = useQuery({
    queryKey: ["admin-post", id], enabled: !isNew,
    queryFn: async () => { const { data, error } = await supabase.from("posts").select("*").eq("id", id!).maybeSingle(); if (error) throw error; return data; },
  });
  useEffect(() => {
    if (existing) {
      setF({ title: existing.title, slug: existing.slug, excerpt: existing.excerpt ?? "", cover_image_url: existing.cover_image_url ?? "", content: existing.content, category: existing.category, tags: existing.tags ?? [], author_id: existing.author_id ?? "", status: existing.status, published_at: toLocalInput(existing.published_at), seo_title: existing.seo_title ?? "", seo_description: existing.seo_description ?? "" });
      setSlugTouched(true);
    }
  }, [existing]);

  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const onTitle = (v: string) => setF((p) => ({ ...p, title: v, slug: slugTouched ? p.slug : slugify(v) }));
  const addTag = () => { const v = tagInput.trim().replace(/,$/, ""); if (v && !f.tags.includes(v)) set("tags", [...f.tags, v]); setTagInput(""); };

  const upload = async (file: File | undefined, target: "cover" | "inline") => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please choose an image file");
    setUploading(true);
    try {
      const url = await uploadBlogImage(file);
      if (target === "cover") set("cover_image_url", url);
      else {
        const el = contentRef.current; const pos = el?.selectionStart ?? f.content.length;
        const snippet = `\n![${file.name.replace(/\.[^.]+$/, "")}](${url})\n`;
        set("content", f.content.slice(0, pos) + snippet + f.content.slice(pos));
      }
    } catch (e) { toast.error(e instanceof Error ? e.message : "Upload failed"); }
    finally { setUploading(false); }
  };

  const save = async () => {
    if (!f.title.trim() || !f.slug.trim()) return toast.error("Title and slug are required");
    setSaving(true);
    const publishedAt = f.status === "published" ? (f.published_at ? new Date(f.published_at).toISOString() : new Date().toISOString()) : (f.published_at ? new Date(f.published_at).toISOString() : null);
    const row = { title: f.title.trim(), slug: slugify(f.slug), excerpt: f.excerpt || null, cover_image_url: f.cover_image_url || null, content: f.content, category: f.category, tags: f.tags, author_id: f.author_id || null, status: f.status, published_at: publishedAt, seo_title: f.seo_title || null, seo_description: f.seo_description || null };
    const res = isNew ? await supabase.from("posts").insert(row).select("id").single() : await supabase.from("posts").update(row).eq("id", id!).select("id").single();
    setSaving(false);
    if (res.error) return toast.error(res.error.code === "23505" ? "That slug is already used by another post" : res.error.message);
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["admin-posts"] });
    if (isNew) nav(`/admin/posts/${res.data.id}`, { replace: true });
  };

  const input = "w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const label = "mb-1.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground";
  const scheduled = f.status === "published" && f.published_at && new Date(f.published_at) > new Date();

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link to="/admin/posts" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} />All posts</Link>
        <div className="flex items-center gap-3">
          {!isNew && f.status === "published" && <Button asChild variant="ghost" size="sm"><Link to={`/blog/${f.slug}`} target="_blank">View</Link></Button>}
          <Button onClick={save} disabled={saving} className="rounded-full">{saving && <Loader2 className="animate-spin" />}Save</Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <input value={f.title} onChange={(e) => onTitle(e.target.value)} placeholder="Post title" aria-label="Title" className="w-full bg-transparent font-display text-3xl font-bold uppercase placeholder:text-muted-foreground focus:outline-none sm:text-4xl" />
          <div>
            <label className={label}>Excerpt <Counter n={f.excerpt.length} max={200} /></label>
            <textarea rows={2} value={f.excerpt} onChange={(e) => set("excerpt", e.target.value)} className={input} />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-1 rounded-full border border-border p-1 lg:hidden">
                {(["write", "preview"] as const).map((x) => <button key={x} type="button" onClick={() => setTab(x)} className={`rounded-full px-3 py-1 text-xs capitalize ${tab === x ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{x}</button>)}
              </div>
              <span className="hidden font-mono text-[11px] uppercase text-muted-foreground lg:block">Markdown · live preview</span>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
                <ImagePlus size={14} />Insert image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { upload(e.target.files?.[0], "inline"); e.target.value = ""; }} />
              </label>
            </div>
            <div className="grid gap-4 xl:grid-cols-2">
              <textarea ref={contentRef} value={f.content} onChange={(e) => set("content", e.target.value)} aria-label="Content" placeholder="Write in Markdown…" className={`${input} min-h-[560px] font-mono text-[13px] leading-6 ${tab === "preview" ? "hidden lg:block" : ""}`} />
              <div className={`min-h-[560px] overflow-auto rounded-xl border border-border bg-card p-6 ${tab === "write" ? "hidden lg:block" : ""}`}><Markdown content={f.content || "*Nothing to preview yet.*"} /></div>
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="font-medium">{f.status === "published" ? (scheduled ? "Scheduled" : "Published") : "Draft"}</span>
              <Switch checked={f.status === "published"} onCheckedChange={(v) => set("status", v ? "published" : "draft")} aria-label="Publish" />
            </div>
            <label className={`${label} mt-4`}>Publish date</label>
            <input type="datetime-local" value={f.published_at} onChange={(e) => set("published_at", e.target.value)} className={input} />
            <p className="mt-2 text-xs text-muted-foreground">Leave empty to publish now. A future date schedules the post.</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <label className={label}>Cover image</label>
            {f.cover_image_url ? (
              <div className="relative"><img src={f.cover_image_url} alt="Cover" className="aspect-[16/10] w-full rounded-xl object-cover" /><Button size="icon" variant="secondary" className="absolute right-2 top-2 h-7 w-7" onClick={() => set("cover_image_url", "")} aria-label="Remove cover"><X /></Button></div>
            ) : (
              <label className="grid aspect-[16/10] cursor-pointer place-items-center rounded-xl border-2 border-dashed border-border text-sm text-muted-foreground hover:border-primary">
                {uploading ? <Loader2 className="animate-spin" /> : <span className="flex items-center gap-2"><ImagePlus size={16} />Upload</span>}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0], "cover")} />
              </label>
            )}
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
            <div><label className={label}>Slug</label><input value={f.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} className={`${input} font-mono`} /></div>
            <div><label className={label}>Category</label><select value={f.category} onChange={(e) => set("category", e.target.value)} className={input}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><label className={label}>Author</label><select value={f.author_id} onChange={(e) => set("author_id", e.target.value)} className={input}><option value="">—</option>{authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
            <div>
              <label className={label}>Tags</label>
              <div className="mb-2 flex flex-wrap gap-1.5">{f.tags.map((t) => <span key={t} className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs text-primary">{t}<button type="button" onClick={() => set("tags", f.tags.filter((x) => x !== t))} aria-label={`Remove ${t}`}><X size={12} /></button></span>)}</div>
              <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); } }} onBlur={addTag} placeholder="Type and press Enter" className={input} />
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
            <p className="font-medium">SEO</p>
            <div><label className={label}>SEO title <Counter n={f.seo_title.length} max={60} /></label><input value={f.seo_title} onChange={(e) => set("seo_title", e.target.value)} className={input} /></div>
            <div><label className={label}>SEO description <Counter n={f.seo_description.length} max={160} /></label><textarea rows={3} value={f.seo_description} onChange={(e) => set("seo_description", e.target.value)} className={input} /></div>
          </div>
        </aside>
      </div>
    </div>
  );
};
export default AdminEditor;
