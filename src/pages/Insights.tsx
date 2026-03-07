import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Landmark, Brain, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "SME Growth", "Capital Strategy", "AI Tools", "Fundraising"] as const;

const iconMap: Record<string, typeof TrendingUp> = {
  "SME Growth": TrendingUp,
  "Capital Strategy": Landmark,
  "AI Tools": Brain,
  "Fundraising": Rocket,
};

// Fallback static articles (shown when no DB posts exist)
const fallbackArticles = [
  { category: "SME Growth", title: "Scaling Beyond $5M ARR: The Playbook for Asian SMEs", excerpt: "How high-growth SMEs in Southeast Asia are structuring operations, talent, and market entry to break through revenue plateaus.", date: "Mar 5, 2026", readTime: "8 min", slug: "scaling-beyond-5m", featured: true },
  { category: "Capital Strategy", title: "Equity vs. Debt: Choosing the Right Capital Stack in 2026", excerpt: "A framework for founders weighing dilution against leverage — and why hybrid instruments are gaining traction among growth-stage companies.", date: "Feb 24, 2026", readTime: "7 min", slug: "equity-vs-debt", featured: false },
  { category: "AI Tools", title: "5 AI Tools Transforming SME Financial Operations", excerpt: "From automated cash-flow forecasting to AI-powered due diligence, these tools are giving lean teams enterprise-grade capabilities.", date: "Feb 12, 2026", readTime: "6 min", slug: "ai-tools-sme", featured: false },
  { category: "Fundraising", title: "Why 70% of Startup Pitches Fail — And How AI Can Help", excerpt: "Data-driven insights on what investors actually look for, and how AI pitch analysis tools are improving founder success rates by 3x.", date: "Jan 30, 2026", readTime: "9 min", slug: "startup-pitches-fail", featured: false },
  { category: "SME Growth", title: "Lessons from 50 SMEs Expanding Across Southeast Asia", excerpt: "Key patterns and pitfalls we've observed from helping companies enter multiple Asian markets simultaneously.", date: "Jan 22, 2026", readTime: "7 min", slug: "50-smes-expanding", featured: false },
  { category: "Capital Strategy", title: "The Rise of Revenue-Based Financing in Asia", excerpt: "An alternative to equity dilution: how RBF is becoming the preferred funding mechanism for profitable SMEs.", date: "Jan 10, 2026", readTime: "9 min", slug: "rbf-asia", featured: false },
  { category: "AI Tools", title: "How AI is Transforming Due Diligence for Investors", excerpt: "Automated compliance checks, risk scoring, and document analysis are changing how investors evaluate companies.", date: "Dec 28, 2025", readTime: "5 min", slug: "ai-due-diligence", featured: false },
  { category: "Fundraising", title: "Building a Fundraising Data Room That Closes Deals", excerpt: "The exact structure, documents, and metrics that top-tier investors expect.", date: "Dec 15, 2025", readTime: "6 min", slug: "data-room", featured: false },
  { category: "SME Growth", title: "Unit Economics Deep Dive: Growth vs. Profitability", excerpt: "A data-driven framework for SME founders to decide when to burn cash for growth and when to optimize for margins.", date: "Dec 1, 2025", readTime: "10 min", slug: "unit-economics", featured: false },
];

interface Article {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
  featured: boolean;
}

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [articles, setArticles] = useState<Article[]>(fallbackArticles);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("title, slug, excerpt, category, read_time, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false });

      if (data && data.length > 0) {
        setArticles(
          data.map((p, i) => ({
            category: p.category,
            title: p.title,
            excerpt: p.excerpt || "",
            date: new Date(p.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            readTime: p.read_time || "5 min",
            slug: p.slug,
            featured: i === 0,
          }))
        );
      }
    };
    fetchPosts();
  }, []);

  const filtered = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const featured = filtered.find((a) => a.featured) || filtered[0];
  const rest = filtered.filter((a) => a !== featured);
  const FeaturedIcon = iconMap[featured?.category] || TrendingUp;

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-36 pb-16">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">Insights</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mt-3 mb-4 leading-[1.08]">
              Analysis &{" "}
              <span className="text-gradient-accent">Thought Leadership</span>
            </h1>
            <p className="text-primary-foreground/50 text-lg leading-relaxed font-light">
              Expert perspectives on SME growth, capital strategy, AI business tools, and startup fundraising.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category filter */}
      <section className="bg-background border-b border-border/50 sticky top-[72px] z-20">
        <div className="container">
          <div className="flex items-center gap-1 py-3 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-ice/10 text-ice"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container">
          {featured && (
            <motion.article
              key={featured.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-card mb-10 cursor-pointer group"
            >
              <Link to={`/insights/${featured.slug}`} className="grid md:grid-cols-2">
                <div className="bg-hero p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-md bg-ice/8 flex items-center justify-center">
                      <FeaturedIcon size={12} className="text-ice" />
                    </div>
                    <span className="text-ice text-[10px] font-semibold uppercase tracking-widest">{featured.category}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-4 group-hover:text-ice transition-colors leading-tight">
                    {featured.title}
                  </h2>
                  <p className="text-primary-foreground/40 text-sm leading-relaxed mb-4 font-light">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-[11px] text-primary-foreground/25 tracking-wide">
                    <span>{featured.date}</span>
                    <span>{featured.readTime}</span>
                  </div>
                </div>
                <div className="bg-gradient-subtle p-10 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-xl bg-ice/8 flex items-center justify-center">
                    <FeaturedIcon size={40} className="text-ice/40" />
                  </div>
                </div>
              </Link>
            </motion.article>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a, i) => {
              const Icon = iconMap[a.category] || TrendingUp;
              return (
                <motion.article
                  key={a.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group bg-card rounded-xl p-7 border border-border/50 hover:shadow-elevated hover:border-ice/15 transition-all duration-300 cursor-pointer"
                >
                  <Link to={`/insights/${a.slug}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-md bg-ice/8 flex items-center justify-center">
                        <Icon size={12} className="text-ice" />
                      </div>
                      <span className="text-ice text-[10px] font-semibold uppercase tracking-widest">{a.category}</span>
                    </div>
                    <h3 className="font-display text-[15px] font-semibold text-card-foreground mb-3 leading-snug group-hover:text-ice transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-light">{a.excerpt}</p>
                    <div className="flex items-center gap-4 text-[11px] text-muted-foreground/50 tracking-wide">
                      <span>{a.date}</span>
                      <span>{a.readTime}</span>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-hero">
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground mb-4 leading-tight">Get Personalized Insights</h2>
          <Link to="/diagnostic" className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
            Try Free AI Diagnostic <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Insights;
