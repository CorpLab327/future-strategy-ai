import { motion } from "framer-motion";
import { FileText, BarChart3, Users } from "lucide-react";
import { Link } from "react-router-dom";

const cases = [
  {
    tag: "Series A",
    title: "FinTech Startup Raises $8M",
    description: "Helped a Singapore-based fintech optimize their pitch and financial model, resulting in an oversubscribed Series A round.",
    metric: "$8M raised in 6 weeks",
    icon: BarChart3,
  },
  {
    tag: "Expansion",
    title: "E-Commerce Expands to 5 Markets",
    description: "AI-driven market analysis identified optimal entry points across Southeast Asia, reducing expansion costs by 40%.",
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
    <section className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">Case Studies</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Proven Results Across Industries
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Real outcomes from SMEs that leveraged CorporateLab's AI-powered advisory platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-elevated transition-all duration-300"
            >
              <div className="bg-hero p-6">
                <span className="inline-block bg-gold/20 text-gold text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {c.tag}
                </span>
                <h3 className="font-display text-lg font-semibold text-primary-foreground">{c.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{c.description}</p>
                <div className="flex items-center gap-2 text-gold font-semibold text-sm">
                  <c.icon size={16} />
                  {c.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:underline"
          >
            Discuss your project with us →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
