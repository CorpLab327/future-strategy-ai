import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingDown, AlertCircle, Brain } from "lucide-react";

const articles = [
  {
    category: "AI Infrastructure",
    icon: Brain,
    title: "Future of AI Infrastructure",
    excerpt: "How AI-powered systems are reshaping enterprise infrastructure, from intelligent automation to predictive maintenance at global scale.",
    date: "Mar 8, 2026",
  },
  {
    category: "Capital Strategy",
    icon: TrendingDown,
    title: "Capital Strategy for Startups",
    excerpt: "A data-driven framework for early-stage founders navigating fundraising, capital structuring, and investor alignment in 2026.",
    date: "Feb 24, 2026",
  },
  {
    category: "Web3",
    icon: AlertCircle,
    title: "Web3 and Real Asset Tokenization",
    excerpt: "How blockchain technology is unlocking liquidity in real-world assets — from property to solar infrastructure — and what it means for founders.",
    date: "Feb 12, 2026",
  },
];

const ThoughtLeadershipSection = () => {
  return (
    <section className="py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12"
        >
          <div>
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">CorporateLab Insights</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 leading-tight">
              Market Intelligence
            </h2>
            <p className="text-muted-foreground text-sm font-light mt-2 max-w-lg">
              AI strategy analysis, SME capital trends, and investment intelligence from the CorporateLab platform.
            </p>
          </div>
          <Link to="/insights" className="text-ice font-medium text-sm hover:underline flex items-center gap-1 shrink-0">
            All articles <ArrowRight size={13} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl p-7 border border-border/50 hover:shadow-elevated hover:border-ice/15 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-md bg-ice/8 flex items-center justify-center">
                  <a.icon size={13} className="text-ice" />
                </div>
                <span className="text-ice text-[10px] font-semibold uppercase tracking-widest">{a.category}</span>
              </div>
              <h3 className="font-display text-[15px] font-semibold text-card-foreground mb-3 leading-snug group-hover:text-ice transition-colors">
                {a.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-light">{a.excerpt}</p>
              <span className="text-[11px] text-muted-foreground/60 tracking-wide">{a.date}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThoughtLeadershipSection;
