import { ReactNode, useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

type State = { loading: boolean; user: User | null; isAdmin: boolean };

export const useAdmin = (): State => {
  const [s, setS] = useState<State>({ loading: true, user: null, isAdmin: false });
  useEffect(() => {
    let alive = true;
    const check = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { if (alive) setS({ loading: false, user: null, isAdmin: false }); return; }
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
      if (alive) setS({ loading: false, user, isAdmin: !!data });
    };
    const { data: sub } = supabase.auth.onAuthStateChange(() => { setTimeout(check, 0); });
    check();
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);
  return s;
};

export const AdminShell = ({ children }: { children: ReactNode }) => {
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/admin/posts" className="font-display text-lg font-bold uppercase">Corporate <span className="text-primary">Lab</span> <span className="ml-2 font-mono text-xs text-muted-foreground">/ admin</span></Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/blog" target="_blank">View blog</Link></Button>
            <Button variant="outline" size="sm" className="rounded-full" onClick={async () => { await supabase.auth.signOut(); nav("/admin/login"); }}><LogOut />Sign out</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">{children}</main>
    </div>
  );
};

export const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const { loading, user, isAdmin } = useAdmin();
  const loc = useLocation();
  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!m) { m = document.createElement("meta"); m.name = "robots"; document.head.appendChild(m); }
    m.content = "noindex, nofollow";
  }, []);
  if (loading) return <div className="grid min-h-screen place-items-center bg-background text-muted-foreground">Loading…</div>;
  if (!user) return <Navigate to="/admin/login" state={{ from: loc.pathname }} replace />;
  if (!isAdmin) return (
    <div className="grid min-h-screen place-items-center bg-background px-5 text-center text-foreground">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase">No admin access</h1>
        <p className="mt-3 text-muted-foreground">Signed in as {user.email}. Ask the site owner to grant this account the admin role.</p>
        <Button className="mt-6 rounded-full" variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </div>
    </div>
  );
  return <AdminShell>{children}</AdminShell>;
};
