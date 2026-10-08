import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/blog/admin";

const AdminLogin = () => {
  const nav = useNavigate();
  const loc = useLocation();
  const { user, loading } = useAdmin();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const from = (loc.state as { from?: string } | null)?.from ?? "/admin/posts";

  useEffect(() => { if (!loading && user) nav(from, { replace: true }); }, [loading, user, nav, from]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin/login` } });
        if (error) throw error;
        toast.success("Check your email to confirm your account, then sign in.");
        setMode("in");
      }
    } catch (err) { toast.error(err instanceof Error ? err.message : "Sign-in failed"); }
    finally { setBusy(false); }
  };

  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <div className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <form onSubmit={submit} className="w-full max-w-sm rounded-3xl border border-border bg-card p-8">
        <p className="font-display text-lg font-bold uppercase">Corporate <span className="text-primary">Lab</span></p>
        <h1 className="mt-6 font-display text-3xl font-bold uppercase">{mode === "in" ? "Admin sign in" : "Create account"}</h1>
        <div className="mt-6 grid gap-3">
          <input required type="email" placeholder="Email" aria-label="Email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input required type="password" minLength={8} placeholder="Password" aria-label="Password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button disabled={busy} className="rounded-full">{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</Button>
        </div>
        <button type="button" className="mt-5 text-sm text-muted-foreground hover:text-foreground" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "No account yet? Create one" : "Have an account? Sign in"}
        </button>
      </form>
    </div>
  );
};
export default AdminLogin;
