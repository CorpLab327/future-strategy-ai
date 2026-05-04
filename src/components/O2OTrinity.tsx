import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Server, Coins } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    id: "ai",
    title: "AI & Intelligence",
    tagline: "The Cognitive Layer",
    description: "Autonomous decision-engines and the cognitive layer of enterprise — proprietary models that redefine how organizations decide, operate, and scale.",
    specs: ["Autonomous Decision-Engines", "Enterprise AI", "Proprietary Models", "Cognitive Workflows"],
    color: "blue" as const,
  },
  {
    icon: Server,
    id: "infra",
    title: "Physical Infrastructure",
    tagline: "The Digital-Physical Backbone",
    description: "Investing in the digital-physical backbone — data centers, connectivity, and renewable energy — that anchors intelligence into the real economy.",
    specs: ["Data Centers", "Global Connectivity", "Renewable Energy", "Edge Compute"],
    color: "orange" as const,
  },
  {
    icon: Coins,
    id: "capital",
    title: "Strategic Capital",
    tagline: "Patient Private Liquidity",
    description: "Patient, private capital deployed to bridge ventures from Seed through Series B and toward global liquidity — without the constraints of traditional fund cycles.",
    specs: ["Patient Capital", "Series A → B Bridge", "Global Liquidity Pathways", "APAC-Global Reach"],
    color: "hybrid" as const,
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
            The Core Pillars
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Intelligence. Infrastructure. <span className="text-gradient-accent">Capital.</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto mt-5 font-light leading-relaxed">
            A Single Family Office investing across the three pillars that define the next
            industrial era — the cognitive layer, the physical backbone, and the patient
            capital that scales them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            const isBlue = pillar.color === "blue";
            const isHybrid = pillar.color === "hybrid";
            const borderClass = isHybrid ? "pulse-blue" : isBlue ? "pulse-blue" : "pulse-orange";
            const glowClass = isHybrid ? "shadow-blue" : isBlue ? "shadow-blue" : "shadow-orange";
            const iconColor = isHybrid ? "text-primary" : isBlue ? "text-primary" : "text-accent";
            const dotBg = isHybrid ? "bg-accent/30" : isBlue ? "bg-primary/30" : "bg-accent/30";
            const iconBg = isHybrid
              ? "bg-gradient-to-br from-primary/10 to-accent/10"
              : isBlue ? "bg-primary/5" : "bg-accent/5";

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
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
                    <pillar.icon size={24} strokeWidth={1.5} className={iconColor} />
                  </div>
                </div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  {pillar.tagline}
                </p>
                <h3 className={`font-display text-xl font-bold mb-3 transition-colors duration-300 ${isActive ? (isHybrid ? "text-primary" : isBlue ? "text-primary" : "text-accent") : "text-foreground"}`}>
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
