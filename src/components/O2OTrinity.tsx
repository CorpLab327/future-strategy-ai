import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Server, Zap } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    id: "ai",
    title: "AI & Intelligence",
    tagline: "Autonomous Logic Layer",
    description: "Autonomous logic, LLM infrastructure, and decision-engines that transform raw data into operational intelligence.",
    specs: ["LLM Infrastructure", "Decision Engines", "Autonomous Agents", "Enterprise AI Workflows"],
    color: "green" as const,
  },
  {
    icon: Server,
    id: "infra",
    title: "Physical Infrastructure",
    tagline: "Compute & Connectivity",
    description: "High-density compute, data centers, and global connectivity — the physical backbone of the intelligence economy.",
    specs: ["Data Centers", "Edge Compute", "Global Connectivity", "Compute Orchestration"],
    color: "blue" as const,
  },
  {
    icon: Zap,
    id: "energy",
    title: "Renewable Energy",
    tagline: "Sustainable Power Grid",
    description: "Powering the future through sustainable grids and energy-efficient hardware. Clean energy meets critical infrastructure.",
    specs: ["Solar Infrastructure", "Energy Storage", "Grid Optimization", "Carbon-Neutral Compute"],
    color: "green" as const,
  },
];

const O2OTrinity = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="trinity" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-glow-green opacity-30" />
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-primary/60 mb-4">
            [ Why O2O? ]
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            The Brain, The Body, The Power.
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
            Software (AI) is the brain, but Infrastructure and Energy are the body. The most valuable projects 
            bridge the digital-physical divide, creating a self-sustaining loop of intelligence and power.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            const borderClass = pillar.color === "green" ? "pulse-green" : "pulse-blue";
            const glowClass = pillar.color === "green" ? "shadow-green" : "shadow-blue";
            const textClass = pillar.color === "green" ? "text-gradient-green" : "text-gradient-blue";

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                onMouseEnter={() => setActive(pillar.id)}
                onMouseLeave={() => setActive(null)}
                className={`bento-card cursor-pointer ${isActive ? glowClass : ""} ${borderClass}`}
              >
                <div className="mb-6">
                  <pillar.icon size={28} className={pillar.color === "green" ? "text-primary" : "text-[hsl(185,100%,50%)]"} />
                </div>
                <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  {pillar.tagline}
                </p>
                <h3 className={`font-display text-xl font-bold mb-3 ${isActive ? textClass : "text-foreground"}`}>
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
                  {pillar.description}
                </p>
                <div className="space-y-2">
                  {pillar.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2">
                      <div className={`w-1 h-1 rounded-full ${pillar.color === "green" ? "bg-primary/50" : "bg-[hsl(185,100%,50%)]/50"}`} />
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
