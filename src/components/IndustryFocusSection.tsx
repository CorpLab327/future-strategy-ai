import { motion } from "framer-motion";
import { Brain, Server } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "AI Vertical",
    subtitle: "Autonomous Intelligence",
    description:
      "Investing in autonomous agents, AI-native enterprise workflows, and systems that replace manual decision-making at scale.",
    areas: ["Autonomous Agents", "Enterprise AI Workflows", "Decision Intelligence"],
  },
  {
    icon: Server,
    title: "Infrastructure",
    subtitle: "Compute & Data Layer",
    description:
      "Investing in data orchestration platforms, compute optimization, and the foundational layer that makes scalable AI possible.",
    areas: ["Data Orchestration", "Compute Optimization", "MLOps & Pipelines"],
  },
];

const IndustryFocusSection = () => {
  return (
    <section id="focus" className="py-32 relative">
      <div className="container max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-accent text-[11px] tracking-[0.3em] uppercase mb-4 font-medium">
            Industry Focus
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Where We Deploy
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-card border border-border rounded-xl p-10 transition-all duration-500 hover:border-accent/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-6">
                  <pillar.icon size={22} className="text-accent" />
                </div>
                <p className="text-accent text-[10px] tracking-[0.2em] uppercase font-medium mb-2">
                  {pillar.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light mb-8">
                  {pillar.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {pillar.areas.map((area) => (
                    <span
                      key={area}
                      className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground bg-secondary px-3 py-1.5 rounded-full border border-border"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryFocusSection;
