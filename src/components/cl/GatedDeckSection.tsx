import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Lock, CheckCircle2, FileText, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const Schema = z.object({
  full_name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(160),
  role: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(255),
  partnership_interest: z.string().trim().max(500).optional(),
});

const interests = ["Renewable Energy","AI Infrastructure","Government / ESG","Smart Cities","Web3 / Tokenization","Co-investment"];

const Field = ({label,value,onChange,placeholder,type="text"}:{label:string;value:string;onChange:(v:string)=>void;placeholder?:string;type?:string}) => (
  <div>
    <label className="block font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-2">{label}</label>
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      className="w-full bg-background/60 border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition" />
  </div>
);

const GatedDeckSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ full_name:"", company:"", role:"", email:"", partnership_interest:"" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Schema.safeParse(form);
    if (!parsed.success) {
      toast({ title:"Please review the form", description:parsed.error.errors[0].message, variant:"destructive" });
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.from("deck_requests").insert([parsed.data as Required<typeof parsed.data>]);
      if (error) throw error;
      await supabase.functions.invoke("send-strategic-deck", { body: parsed.data });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      toast({ title:"Something went wrong", description:"Please try again in a moment.", variant:"destructive" });
    } finally { setLoading(false); }
  };

  return (
    <section id="deck" className="relative py-32 lg:py-40 bg-panel border-y border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow-blue opacity-50" />
      <div className="container max-w-6xl px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="eyebrow mb-5 flex items-center gap-2"><Lock size={11} /> Restricted Access</p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
              The Strategic <span className="text-gradient-blue">Intelligence Deck.</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Our complete framework for the energy-powered future economy — including the 板上 / 板下 thesis, AI × infrastructure mapping, and partnership models we deploy with governments, operators and institutional partners.
            </p>
            <ul className="space-y-3.5">
              {["O2O2O Energy Operating System framework","Above & Below the Panel investment matrix","AI × Energy convergence playbook","Partnership & co-investment structures"].map(b => (
                <li key={b} className="flex items-start gap-3 text-sm text-foreground"><FileText className="text-accent shrink-0 mt-0.5" size={15} />{b}</li>
              ))}
            </ul>
          </div>
          <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
            className="relative bg-card border border-border rounded-xl p-8 sm:p-10 shadow-elevated">
            <div className="absolute inset-x-0 top-0 h-1 rounded-t-xl" style={{background:"var(--gradient-trinity)"}} />
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center mx-auto mb-6"><CheckCircle2 className="text-accent" size={28} /></div>
                <h3 className="font-display text-2xl font-bold mb-3">Deck on its way.</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">Check your inbox — you will receive the Strategic Intelligence Deck shortly, along with a short note from a partner at the Lab.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="mb-2">
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">Request access</p>
                  <p className="font-display text-xl font-bold">Unlock the Vision Deck</p>
                </div>
                <Field label="Full name" value={form.full_name} onChange={v=>setForm({...form,full_name:v})} placeholder="Jane Chan" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Company" value={form.company} onChange={v=>setForm({...form,company:v})} placeholder="Suenos Group" />
                  <Field label="Role" value={form.role} onChange={v=>setForm({...form,role:v})} placeholder="Partner" />
                </div>
                <Field type="email" label="Email" value={form.email} onChange={v=>setForm({...form,email:v})} placeholder="you@company.com" />
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground mb-2">Partnership interest</label>
                  <div className="flex flex-wrap gap-2">
                    {interests.map(i => (
                      <button key={i} type="button" onClick={()=>setForm({...form,partnership_interest:i})}
                        className={`px-3 py-1.5 text-[11px] font-medium rounded-md border transition-all ${form.partnership_interest===i ? "bg-primary text-primary-foreground border-primary" : "bg-background/40 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`}>{i}</button>
                    ))}
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full mt-3 disabled:opacity-60">
                  {loading ? "Sending…" : (<>Access Strategic Deck <ArrowRight size={15} /></>)}
                </button>
                <p className="text-[10px] text-muted-foreground leading-relaxed pt-2">By requesting access you agree that Corporate Lab may contact you regarding this enquiry. Data is handled per the Hong Kong PDPO.</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default GatedDeckSection;
