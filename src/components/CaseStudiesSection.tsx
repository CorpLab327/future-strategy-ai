import { motion } from "framer-motion";
import { BarChart3, Users, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const cases = [
  {
    tag: "Series A",
    title: "FinTech Startup Raises $8M",
    description: "Consulted with a Singapore-based fintech to optimise their pitch and financial model, contributing to an oversubscribed Series A round.",
    metric: "$8M raised in 6 weeks",
    icon: BarChart3,
  },
  {
    tag: "Expansion",
    title: "E-Commerce Expands to 5 Markets",
    description: "AI-driven market analysis identified optimal entry points across Southeast Asia, helping reduce expansion costs by 40%.",
    metric: "5 markets in 12 months",
    icon: Users,
  },
  {
    tag: "Strategy",
    title: "Manufacturing SME Pivots to SaaS",
    description: "Our diagnostic identified untapped recurring revenue potential, guiding a successful business model transformation.",
    metric: "3x revenue in 18 months",
    icon: FileText,
  },
];

const CaseStudiesSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mb-16"
        >
          <span className="text-ice text-[11px] font-semibold tracking-widest uppercase">Case Studies</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Proven Results
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Real outcomes from SMEs that leveraged Corporate Lab Strategic Fund's AI-powered consulting.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-elevated transition-all duration-300"
            >
              <div className="bg-hero p-6 pb-5">
                <span className="inline-block bg-ice/15 text-ice text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider mb-3">
                  {c.tag}
                </span>
                <h3 className="font-display text-base font-semibold text-foreground">{c.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-light">{c.description}</p>
                <div className="flex items-center gap-2 text-ice font-semibold text-sm">
                  <c.icon size={14} />
                  {c.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/contact" className="text-ice font-medium text-sm hover:underline">
            Discuss your project with us →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
