import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    category: "Funding",
    title: "Why SMEs Fail to Raise Funding — And How to Fix It",
    excerpt: "The 5 most common mistakes SMEs make when approaching investors, and the AI-driven frameworks that increase success rates by 3x.",
    date: "Mar 2, 2026",
  },
  {
    category: "AI Strategy",
    title: "AI Opportunities in the Travel Industry",
    excerpt: "How travel and hospitality SMEs can leverage AI for dynamic pricing, demand forecasting, and personalized guest experiences.",
    date: "Feb 18, 2026",
  },
  {
    category: "Investment",
    title: "Solar Investment Economics: A 2026 Outlook",
    excerpt: "Breaking down the capital requirements, ROI timelines, and funding strategies for solar energy ventures across Asia.",
    date: "Feb 5, 2026",
  },
];

const ThoughtLeadershipSection = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12"
        >
          <div>
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Insights</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Thought Leadership
            </h2>
          </div>
          <Link
            to="/insights"
            className="text-gold font-semibold text-sm hover:underline flex items-center gap-1"
          >
            View all articles <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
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
              <span className="text-xs text-muted-foreground">{a.date}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThoughtLeadershipSection;
