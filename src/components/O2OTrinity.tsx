import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Building2, Cpu } from "lucide-react";

const pillars = [
  {
    icon: Sun,
    id: "energy",
    title: "Renewable Energy",
    tagline: "Layer 01 · The Foundation",
    description: "Solar generation, storage, smart grids and long-tenor power assets. The base layer everything else is built on — and the primary focus of the family office.",
    specs: ["Utility-Scale Solar", "Battery & Storage", "Smart Grids & VPPs", "Government PPAs"],
    color: "yellow" as const,
  },
  {
    icon: Building2,
    id: "infra",
    title: "Future Infrastructure",
    tagline: "Layer 02 · The Backbone",
    description: "The physical and digital infrastructure that renewable energy enables — smart cities, energy-positive real estate, data infrastructure and sustainable development.",
    specs: ["Smart Cities & Buildings", "Energy-Paired Data Centers", "Mobility & Charging", "Sustainable Development"],
    color: "blue" as const,
  },
  {
    icon: Cpu,
    id: "economies",
    title: "Energy-Powered Economies",
    tagline: "Layer 03 · The Extension",
    description: "AI, intelligent systems and future technologies are extensions of the energy thesis — industries that only exist at scale because clean power makes them possible.",
    specs: ["AI Compute & Data", "Intelligent Systems", "Industrial Automation", "Digital Economies"],
    color: "green" as const,
  },
];

const O2OTrinity = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="trinity" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-glow-yellow opacity-30" />
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium text-[hsl(var(--highlight))] tracking-widest uppercase mb-4">
            Investment Strategy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Energy. Infrastructure. <span className="text-gradient-yellow">Future Economies.</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-5 font-light leading-relaxed">
            Three layers, one thesis. Renewable energy is the foundation.
            Infrastructure is the backbone. Everything else — AI, intelligent
            systems, future industries — is an extension powered by the first two.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            const c = pillar.color;
            const glowClass = c === "yellow" ? "shadow-yellow" : c === "blue" ? "shadow-blue" : "shadow-green";
            const iconColor = c === "yellow" ? "text-[hsl(var(--highlight))]" : c === "blue" ? "text-primary" : "text-[hsl(var(--accent))]";
            const dotBg = c === "yellow" ? "bg-[hsl(var(--highlight))]/40" : c === "blue" ? "bg-primary/40" : "bg-[hsl(var(--accent))]/40";
            const iconBg = c === "yellow" ? "bg-[hsl(var(--highlight))]/10" : c === "blue" ? "bg-primary/10" : "bg-[hsl(var(--accent))]/10";
            const borderClass = "border border-border/60 hover:border-foreground/20";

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
                <h3 className={`font-display text-xl font-bold mb-3 transition-colors duration-300 ${isActive ? iconColor : "text-foreground"}`}>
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

        {/* Hierarchy bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex items-center justify-center gap-3 text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-mono"
        >
          <span className="text-[hsl(var(--highlight))]">Energy</span>
          <span className="opacity-40">→</span>
          <span className="text-primary">Infrastructure</span>
          <span className="opacity-40">→</span>
          <span className="text-[hsl(var(--accent))]">Future Economies</span>
        </motion.div>
      </div>
    </section>
  );
};

export default O2OTrinity;
