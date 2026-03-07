import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Landmark, Brain, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "SME Growth", "Capital Strategy", "AI Tools", "Fundraising"] as const;

const articles = [
  {
    category: "SME Growth",
    icon: TrendingUp,
    title: "Scaling Beyond $5M ARR: The Playbook for Asian SMEs",
    excerpt: "How high-growth SMEs in Southeast Asia are structuring operations, talent, and market entry to break through revenue plateaus.",
    date: "Mar 5, 2026",
    readTime: "8 min",
    featured: true,
  },
  {
    category: "Capital Strategy",
    icon: Landmark,
    title: "Equity vs. Debt: Choosing the Right Capital Stack in 2026",
    excerpt: "A framework for founders weighing dilution against leverage — and why hybrid instruments are gaining traction among growth-stage companies.",
    date: "Feb 24, 2026",
    readTime: "7 min",
    featured: false,
  },
  {
    category: "AI Tools",
    icon: Brain,
    title: "5 AI Tools Transforming SME Financial Operations",
    excerpt: "From automated cash-flow forecasting to AI-powered due diligence, these tools are giving lean teams enterprise-grade capabilities.",
    date: "Feb 12, 2026",
    readTime: "6 min",
    featured: false,
  },
  {
    category: "Fundraising",
    icon: Rocket,
    title: "Why 70% of Startup Pitches Fail — And How AI Can Help",
    excerpt: "Data-driven insights on what investors actually look for, and how AI pitch analysis tools are improving founder success rates by 3x.",
    date: "Jan 30, 2026",
    readTime: "9 min",
    featured: false,
  },
  {
    category: "SME Growth",
    icon: TrendingUp,
    title: "Lessons from 50 SMEs Expanding Across Southeast Asia",
    excerpt: "Key patterns and pitfalls we've observed from helping companies enter multiple Asian markets simultaneously — and what separates winners.",
    date: "Jan 22, 2026",
    readTime: "7 min",
    featured: false,
  },
  {
    category: "Capital Strategy",
    icon: Landmark,
    title: "The Rise of Revenue-Based Financing in Asia",
    excerpt: "An alternative to equity dilution: how RBF is becoming the preferred funding mechanism for profitable SMEs with predictable cash flows.",
    date: "Jan 10, 2026",
    readTime: "9 min",
    featured: false,
  },
  {
    category: "AI Tools",
    icon: Brain,
    title: "How AI is Transforming Due Diligence for Investors",
    excerpt: "Automated compliance checks, risk scoring, and document analysis are changing how investors evaluate companies — cutting timelines by 60%.",
    date: "Dec 28, 2025",
    readTime: "5 min",
    featured: false,
  },
  {
    category: "Fundraising",
    icon: Rocket,
    title: "Building a Fundraising Data Room That Closes Deals",
    excerpt: "The exact structure, documents, and metrics that top-tier investors expect — and how to present them for maximum credibility.",
    date: "Dec 15, 2025",
    readTime: "6 min",
    featured: false,
  },
  {
    category: "SME Growth",
    icon: TrendingUp,
    title: "Unit Economics Deep Dive: When to Prioritize Growth vs. Profitability",
    excerpt: "A data-driven framework for SME founders to decide when to burn cash for growth and when to optimize for margins.",
    date: "Dec 1, 2025",
    readTime: "10 min",
    featured: false,
  },
];

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const featured = filtered.find((a) => a.featured) || filtered[0];
  const rest = filtered.filter((a) => a !== featured);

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
          {/* Featured */}
          {featured && (
            <motion.article
              key={featured.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-card mb-10 cursor-pointer group"
            >
              <div className="grid md:grid-cols-2">
                <div className="bg-hero p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-md bg-ice/8 flex items-center justify-center">
                      <featured.icon size={12} className="text-ice" />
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
                    <featured.icon size={40} className="text-ice/40" />
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a, i) => (
              <motion.article
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group bg-card rounded-xl p-7 border border-border/50 hover:shadow-elevated hover:border-ice/15 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-md bg-ice/8 flex items-center justify-center">
                    <a.icon size={12} className="text-ice" />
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
              </motion.article>
            ))}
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
