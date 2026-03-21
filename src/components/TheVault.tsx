import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, ArrowRight, FileText, Brain, BarChart3, Loader2, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const vaultContent = [
  {
    category: "Case Study",
    title: "How a HK PropTech Achieved 4.2% Yield with Solar Integration",
    desc: "Deep dive into how agrivoltaic retrofitting boosted net rental returns by 18% across a 12-unit commercial portfolio.",
    icon: BarChart3,
    readTime: "8 min read",
  },
  {
    category: "AI Whitepaper",
    title: "Custom Model Training for Enterprise: A Cost-Benefit Analysis",
    desc: "Comparing fine-tuned proprietary models vs. off-the-shelf LLMs for mid-market companies in financial services.",
    icon: Brain,
    readTime: "12 min read",
  },
  {
    category: "Capital Markets Report",
    title: "2026 Nasdaq IPO Landscape: Timing, Multiples & Sector Trends",
    desc: "Comprehensive analysis of listing windows, median multiples by sector, and underwriter fee benchmarks.",
    icon: FileText,
    readTime: "15 min read",
  },
  {
    category: "Case Study",
    title: "From Series B to Nasdaq in 18 Months: The Finex Story",
    desc: "How Corporate Lab's capital advisory and investor matching shortened the IPO timeline by 40%.",
    icon: BarChart3,
    readTime: "10 min read",
  },
  {
    category: "AI Whitepaper",
    title: "Solar-Powered AI Data Centres: Infrastructure Economics",
    desc: "A technical and financial breakdown of running GPU clusters on dedicated solar, including ROI projections for Hong Kong.",
    icon: Brain,
    readTime: "14 min read",
  },
  {
    category: "Market Intelligence",
    title: "Hong Kong Luxury Real Estate: Q1 2026 Investor Briefing",
    desc: "Pricing trends, rental yield analysis, and opportunity zones across Hong Kong Island and New Territories.",
    icon: FileText,
    readTime: "9 min read",
  },
];

const TheVault = () => {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);

  // Verify stored email exists server-side before granting access
  useEffect(() => {
    const verifyAccess = async () => {
      const vaultEmail = localStorage.getItem("vault_access_email");
      if (!vaultEmail) {
        setIsVerifying(false);
        return;
      }
      try {
        const { count, error } = await supabase
          .from("vault_access")
          .select("id", { count: "exact", head: true })
          .eq("email", vaultEmail);
        if (!error && count && count > 0) {
          setUnlocked(true);
        } else {
          localStorage.removeItem("vault_access_email");
        }
      } catch {
        localStorage.removeItem("vault_access_email");
      }
      setIsVerifying(false);
    };
    verifyAccess();
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("vault_access").upsert(
        { email },
        { onConflict: "email" }
      );

      if (error) throw error;

      localStorage.setItem("vault_access_email", email);
      setUnlocked(true);
      toast.success("Welcome to The Vault — exclusive content unlocked.");
    } catch (err) {
      console.error("Vault access error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isVerifying) return null;

  return (
    <section className="py-28 bg-gradient-subtle relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Exclusive Access</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3 leading-tight">
            The Vault
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            {unlocked
              ? "Your exclusive library of case studies, whitepapers, and market intelligence."
              : "Enter your email to unlock our private library of case studies, AI whitepapers, and market intelligence."}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.div
              key="gate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-card rounded-xl shadow-elevated border border-border/50 p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-accent/8 flex items-center justify-center mx-auto mb-5">
                  <Lock size={24} className="text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-card-foreground mb-2">Members Only</h3>
                <p className="text-sm text-muted-foreground font-light mb-6">
                  Get instant access to exclusive insights that inform our advisory work.
                </p>

                <form onSubmit={handleUnlock} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-glow bg-gradient-accent text-accent-foreground py-3 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={15} className="animate-spin" /> Verifying...</>
                    ) : (
                      <>Unlock The Vault <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                </form>

                <p className="text-[10px] text-muted-foreground/50 mt-3">No spam. Instant access. Unsubscribe anytime. Your data is handled in accordance with Hong Kong's <a href="#" className="underline hover:text-accent transition-colors">Personal Data (Privacy) Ordinance (PDPO)</a>.</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto"
            >
              <div className="flex items-center justify-center gap-2 mb-8">
                <Unlock size={14} className="text-accent" />
                <span className="text-[11px] text-accent font-semibold uppercase tracking-widest">Access Granted</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {vaultContent.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-card rounded-xl border border-border/50 p-6 shadow-sm hover:shadow-elevated transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <item.icon size={14} className="text-accent" />
                      <span className="text-[10px] text-accent font-semibold uppercase tracking-widest">{item.category}</span>
                      <span className="ml-auto text-[10px] text-muted-foreground/50">{item.readTime}</span>
                    </div>
                    <h4 className="font-display text-sm font-semibold text-card-foreground mb-2 leading-snug group-hover:text-accent transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-accent text-[11px] font-semibold">
                      Read Full Report
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default TheVault;
