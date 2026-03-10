import { motion } from "framer-motion";
import { AlertTriangle, HelpCircle, TrendingDown, Eye } from "lucide-react";

const problems = [
  {
    icon: HelpCircle,
    title: "Fundraising Confusion",
    description: "Founders waste months chasing the wrong investors with the wrong pitch — because they lack clarity on capital readiness.",
  },
  {
    icon: TrendingDown,
    title: "Cashflow Inefficiencies",
    description: "Revenue grows but cash disappears. Poor working capital management quietly kills otherwise healthy businesses.",
  },
  {
    icon: Eye,
    title: "Lack of Strategic Insight",
    description: "Decisions are made on gut instinct instead of data. Without intelligence, growth becomes guesswork.",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <AlertTriangle size={14} className="text-ice" />
            <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">The Problem</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
            Most Businesses Fail Not Because of Bad Ideas
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            They fail because of poor capital structure and unclear strategy. These three problems silently destroy growth potential.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl border border-border/50 p-8 hover-lift"
            >
              <div className="w-11 h-11 rounded-lg bg-destructive/8 flex items-center justify-center mb-5">
                <problem.icon size={20} className="text-destructive" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-3">{problem.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
