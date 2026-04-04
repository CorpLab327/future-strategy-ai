import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Server, Zap } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    id: "ai",
    title: "AI & Intelligence",
    tagline: "Autonomous Logic Layer",
    description: "Autonomous logic, LLM infrastructure, and AI-native enterprise workflows that transform raw data into operational intelligence.",
    specs: ["LLM Infrastructure", "Decision Engines", "Autonomous Agents", "Enterprise AI Workflows"],
    colorClass: "blue" as const,
  },
  {
    icon: Server,
    id: "infra",
    title: "Physical Infrastructure",
    tagline: "Edge Compute & Data Orchestration",
    description: "High-density compute, edge infrastructure, and data orchestration — the physical backbone of the intelligence economy.",
    specs: ["Edge Computing", "Data Orchestration", "Global Connectivity", "Compute Optimization"],
    colorClass: "orange" as const,
  },
  {
    icon: Zap,
    id: "energy",
    title: "Sustainable Power",
    tagline: "Renewable Energy Grid",
    description: "Powering the future through renewable energy grids and power-to-compute synergy. Clean energy meets critical infrastructure.",
    specs: ["Solar Infrastructure", "Grid Optimization", "Energy Storage", "Power-to-Compute"],
    colorClass: "blue" as const,
  },
];

const O2OTrinity = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="trinity" className="py-32 relative bg-gradient-subtle">
      <div className="absolute inset-0 bg-gradient-glow-blue opacity-40" />
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-primary/70 mb-4">
            [ The O2O Trinity ]
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            The Brain, The Body, The Power.
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
            Software (AI) is the brain, but Infrastructure and Energy are the body. The most valuable projects 
            bridge the digital-physical divide, creating a self-sustaining loop of intelligence and power.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            const isBlue = pillar.colorClass === "blue";
            const borderClass = isBlue ? "pulse-blue" : "pulse-orange";
            const glowClass = isBlue ? "shadow-blue" : "shadow-orange";
            const textClass = isBlue ? "text-gradient-blue" : "text-gradient-orange";
            const iconColor = isBlue ? "text-primary" : "text-accent";
            const dotBg = isBlue ? "bg-primary/40" : "bg-accent/40";

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                onMouseEnter={() => setActive(pillar.id)}
                onMouseLeave={() => setActive(null)}
                className={`glass-card rounded-xl p-6 sm:p-8 cursor-pointer transition-all duration-500 ${isActive ? glowClass : "shadow-card"} ${borderClass}`}
              >
                <div className="mb-6">
                  <pillar.icon size={28} className={iconColor} />
                </div>
                <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  {pillar.tagline}
                </p>
                <h3 className={`font-display text-xl font-bold mb-3 transition-colors duration-300 ${isActive ? textClass : "text-foreground"}`}>
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
                  {pillar.description}
                </p>
                <div className="space-y-2">
                  {pillar.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${dotBg}`} />
                      <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">{spec}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default O2OTrinity;
