import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Building2, BarChart3 } from "lucide-react";

const articles = [
  {
    category: "AI & Infrastructure",
    icon: Brain,
    title: "The Future of Solar-Powered AI Data Centers",
    excerpt: "How integrated solar energy is reducing compute costs and enabling sustainable AI infrastructure at scale.",
    date: "Mar 8, 2026",
  },
  {
    category: "Building & Construction",
    icon: Building2,
    title: "Hong Kong Luxury Renovation Trends 2026",
    excerpt: "Emerging trends in high-end property renovations and agrivoltaic building development across the Greater Bay Area.",
    date: "Feb 24, 2026",
  },
  {
    category: "Capital Markets",
    icon: BarChart3,
    title: "Nasdaq Listing Strategy for Asian Companies",
    excerpt: "A strategic framework for mid-market companies in Asia navigating the path to a US public listing.",
    date: "Feb 12, 2026",
  },
];

const ThoughtLeadershipSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12"
        >
          <div>
            <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Suenos Insights</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 leading-tight">
              Market Intelligence
            </h2>
            <p className="text-muted-foreground text-sm font-light mt-2 max-w-lg">
              Insights across AI infrastructure, Hong Kong real estate, and capital markets strategy.
            </p>
          </div>
          <Link to="/insights" className="text-accent font-medium text-sm hover:underline flex items-center gap-1 shrink-0">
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
              className="group bg-card rounded-xl p-7 border border-border/50 hover:shadow-elevated hover:border-accent/15 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-md bg-accent/8 flex items-center justify-center">
                  <a.icon size={13} className="text-accent" />
                </div>
                <span className="text-accent text-[10px] font-semibold uppercase tracking-widest">{a.category}</span>
              </div>
              <h3 className="font-display text-[15px] font-semibold text-card-foreground mb-3 leading-snug group-hover:text-accent transition-colors">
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
