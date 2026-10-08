import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { fmtDate } from "@/blog/api";

const AdminPosts = () => {
  const qc = useQueryClient();
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["admin-posts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("posts").select("id, title, slug, category, status, published_at, updated_at").order("updated_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const del = async (id: string) => {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Post deleted");
    qc.invalidateQueries({ queryKey: ["admin-posts"] });
  };
  const statusOf = (p: { status: string; published_at: string | null }) =>
    p.status === "draft" ? ["Draft", "bg-muted text-muted-foreground"] : p.published_at && new Date(p.published_at) > new Date() ? ["Scheduled", "bg-accent/15 text-accent"] : ["Published", "bg-primary/15 text-primary"];

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-4xl font-bold uppercase">Posts</h1>
        <Button asChild className="rounded-full"><Link to="/admin/posts/new"><Plus />New post</Link></Button>
      </div>
      {isLoading ? <p className="text-muted-foreground">Loading…</p> : (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-card font-mono text-[11px] uppercase text-muted-foreground"><tr><th className="p-4">Title</th><th className="p-4">Category</th><th className="p-4">Status</th><th className="p-4">Date</th><th className="p-4 text-right">Actions</th></tr></thead>
            <tbody>
              {posts.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No posts yet.</td></tr>}
              {posts.map((p) => { const [label, cls] = statusOf(p); return (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-4 font-medium">{p.title}</td>
                  <td className="p-4 text-muted-foreground">{p.category}</td>
                  <td className="p-4"><span className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${cls}`}>{label}</span></td>
                  <td className="p-4 text-muted-foreground">{fmtDate(p.published_at ?? p.updated_at)}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <Button asChild variant="outline" size="icon" aria-label="Edit"><Link to={`/admin/posts/${p.id}`}><Pencil /></Link></Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button variant="outline" size="icon" aria-label="Delete"><Trash2 /></Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Delete this post?</AlertDialogTitle><AlertDialogDescription>"{p.title}" will be permanently removed.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => del(p.id)}>Delete</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ); })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default AdminPosts;
