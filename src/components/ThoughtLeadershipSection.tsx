import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Landmark, Brain, Rocket } from "lucide-react";

const articles = [
  {
    category: "SME Growth",
    icon: TrendingUp,
    title: "Scaling Beyond $5M ARR: The Playbook for Asian SMEs",
    excerpt: "How high-growth SMEs in Southeast Asia are structuring operations, talent, and market entry to break through revenue plateaus.",
    date: "Mar 5, 2026",
  },
  {
    category: "Capital Strategy",
    icon: Landmark,
    title: "Equity vs. Debt: Choosing the Right Capital Stack in 2026",
    excerpt: "A framework for founders weighing dilution against leverage — and why hybrid instruments are gaining traction among growth-stage companies.",
    date: "Feb 24, 2026",
  },
  {
    category: "AI Tools",
    icon: Brain,
    title: "5 AI Tools Transforming SME Financial Operations",
    excerpt: "From automated cash-flow forecasting to AI-powered due diligence, these tools are giving lean teams enterprise-grade capabilities.",
    date: "Feb 12, 2026",
  },
  {
    category: "Fundraising",
    icon: Rocket,
    title: "Why 70% of Startup Pitches Fail — And How AI Can Help",
    excerpt: "Data-driven insights on what investors actually look for, and how AI pitch analysis tools are improving founder success rates by 3x.",
    date: "Jan 30, 2026",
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
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">Insights</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 leading-tight">
              Latest Analysis
            </h2>
            <p className="text-muted-foreground text-sm font-light mt-2 max-w-lg">
              Expert perspectives on SME growth, capital strategy, AI business tools, and startup fundraising.
            </p>
          </div>
          <Link to="/insights" className="text-ice font-medium text-sm hover:underline flex items-center gap-1 shrink-0">
            All articles <ArrowRight size={13} />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
