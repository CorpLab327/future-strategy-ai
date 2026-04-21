import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Server, Coins } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    id: "ai",
    title: "AI & Intelligence",
    tagline: "Cognitive Layer",
    description: "Strategic investment in autonomous logic and the next era of enterprise AI — systems that redefine how organizations decide, operate, and scale.",
    specs: ["Autonomous Agents", "Enterprise AI Workflows", "Decision Intelligence", "LLM Infrastructure"],
    color: "blue" as const,
  },
  {
    icon: Server,
    id: "infra",
    title: "Infrastructure",
    tagline: "Physical Backbone",
    description: "Building the backbone of the global economy through data, connectivity, and renewable energy — the foundation of the intelligence era.",
    specs: ["Data Centers", "Global Connectivity", "Renewable Energy", "Edge Compute"],
    color: "orange" as const,
  },
  {
    icon: Coins,
    id: "capital",
    title: "Capital",
    tagline: "Patient Liquidity",
    description: "Deploying patient, strategic liquidity to scale ventures across the APAC-Global axis — from Seed to Series A and beyond.",
    specs: ["Patient Capital", "Strategic M&A", "Series A → B Bridge", "APAC-Global Reach"],
    color: "blue" as const,
  },
];

const O2OTrinity = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="trinity" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-glow-blue opacity-30" />
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium text-primary tracking-widest uppercase mb-4">
            The Three Pillars
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Intelligence. Infrastructure. Capital.
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto mt-5 font-light leading-relaxed">
            A private family office investing at the convergence of cognitive systems,
            physical backbone, and patient capital.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            const isBlue = pillar.color === "blue";
            const borderClass = isBlue ? "pulse-blue" : "pulse-orange";
            const glowClass = isBlue ? "shadow-blue" : "shadow-orange";
            const iconColor = isBlue ? "text-primary" : "text-accent";
            const dotBg = isBlue ? "bg-primary/30" : "bg-accent/30";

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                onMouseEnter={() => setActive(pillar.id)}
                onMouseLeave={() => setActive(null)}
                className={`glass-card rounded-2xl p-7 sm:p-8 cursor-pointer transition-all duration-500 ${isActive ? glowClass : "shadow-card"} ${borderClass}`}
              >
                <div className="mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isBlue ? "bg-primary/5" : "bg-accent/5"}`}>
                    <pillar.icon size={24} strokeWidth={1.5} className={iconColor} />
                  </div>
                </div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  {pillar.tagline}
                </p>
                <h3 className={`font-display text-xl font-bold mb-3 transition-colors duration-300 ${isActive ? (isBlue ? "text-primary" : "text-accent") : "text-foreground"}`}>
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
                  {pillar.description}
                </p>
                <div className="space-y-2.5">
                  {pillar.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${dotBg}`} />
                      <span className="text-xs text-muted-foreground tracking-wide">{spec}</span>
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
