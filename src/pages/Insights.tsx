import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  {
    category: "Funding",
    title: "Why SMEs Fail to Raise Funding — And How to Fix It",
    excerpt: "The 5 most common mistakes SMEs make when approaching investors, and the AI-driven frameworks that increase success rates by 3x.",
    date: "Mar 2, 2026",
    readTime: "8 min read",
  },
  {
    category: "AI Strategy",
    title: "AI Opportunities in the Travel Industry",
    excerpt: "How travel and hospitality SMEs can leverage AI for dynamic pricing, demand forecasting, and personalized guest experiences.",
    date: "Feb 18, 2026",
    readTime: "6 min read",
  },
  {
    category: "Investment",
    title: "Solar Investment Economics: A 2026 Outlook",
    excerpt: "Breaking down the capital requirements, ROI timelines, and funding strategies for solar energy ventures across Asia.",
    date: "Feb 5, 2026",
    readTime: "10 min read",
  },
  {
    category: "Growth",
    title: "Scaling Across Southeast Asia: Lessons from 50 SMEs",
    excerpt: "Key patterns and pitfalls we've observed from helping companies expand across multiple Asian markets simultaneously.",
    date: "Jan 22, 2026",
    readTime: "7 min read",
  },
  {
    category: "Technology",
    title: "How AI is Transforming Due Diligence",
    excerpt: "Automated compliance checks, risk scoring, and document analysis are changing how investors evaluate companies.",
    date: "Jan 10, 2026",
    readTime: "5 min read",
  },
  {
    category: "Capital Markets",
    title: "The Rise of Revenue-Based Financing in Asia",
    excerpt: "An alternative to equity dilution: how RBF is becoming the preferred funding mechanism for profitable SMEs in the region.",
    date: "Dec 28, 2025",
    readTime: "9 min read",
  },
];

const Insights = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-hero pt-32 pb-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Insights</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mt-3 mb-4 leading-[1.1]">
              Analysis & <span className="text-gradient-gold">Thought Leadership</span>
            </h1>
            <p className="text-primary-foreground/60 text-lg leading-relaxed">
              In-depth analysis on capital markets, AI strategy, and SME growth across Asia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20 bg-background">
        <div className="container">
          {/* Featured article */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-card mb-10 cursor-pointer group"
          >
            <div className="grid md:grid-cols-2">
              <div className="bg-hero p-10 flex flex-col justify-center">
                <span className="text-gold text-xs font-semibold uppercase tracking-wide mb-3">{articles[0].category}</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-4 group-hover:text-gold transition-colors">
                  {articles[0].title}
                </h2>
                <p className="text-primary-foreground/50 text-sm leading-relaxed mb-4">{articles[0].excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-primary-foreground/30">
                  <span>{articles[0].date}</span>
                  <span>{articles[0].readTime}</span>
                </div>
              </div>
              <div className="bg-gradient-subtle p-10 flex items-center justify-center">
                <div className="w-32 h-32 rounded-2xl bg-gold/10 flex items-center justify-center">
                  <span className="font-display text-5xl font-bold text-gradient-gold">01</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(1).map((a, i) => (
              <motion.article
                key={a.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card rounded-xl p-6 border border-border/50 hover:shadow-elevated hover:border-gold/20 transition-all duration-300 cursor-pointer"
              >
                <span className="text-gold text-xs font-semibold uppercase tracking-wide">{a.category}</span>
                <h3 className="font-display text-base font-semibold text-card-foreground mt-2 mb-3 group-hover:text-gold transition-colors">
                  {a.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{a.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{a.date}</span>
                  <span>{a.readTime}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-hero">
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground mb-4">
            Get Personalized Insights for Your Business
          </h2>
          <Link to="/diagnostic" className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-3.5 rounded-lg font-semibold text-sm hover:shadow-gold transition-all">
            Try Free AI Diagnostic <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Insights;
