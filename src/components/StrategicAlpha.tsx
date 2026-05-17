import { motion } from "framer-motion";
import { Sun, Building2, Cpu } from "lucide-react";
import energyField from "@/assets/cl-energy-field.jpg";

const layers = [
  {
    n: "01",
    icon: Sun,
    title: "Renewable Energy",
    role: "The Core",
    chips: ["Solar", "Storage", "Smart Grids", "PPAs"],
    tone: "highlight" as const,
  },
  {
    n: "02",
    icon: Building2,
    title: "Future Infrastructure",
    role: "The Backbone",
    chips: ["Smart Cities", "Data Centers", "Mobility", "Real Estate"],
    tone: "primary" as const,
  },
  {
    n: "03",
    icon: Cpu,
    title: "Energy-Powered Economies",
    role: "The Extension",
    chips: ["AI Compute", "Automation", "Intelligent Systems", "Digital Economies"],
    tone: "accent" as const,
  },
];

const toneMap = {
  highlight: {
    ring: "ring-[hsl(var(--highlight)/0.35)]",
    bg: "bg-[hsl(var(--highlight)/0.08)]",
    text: "text-[hsl(var(--highlight))]",
    dot: "bg-[hsl(var(--highlight))]",
  },
  primary: {
    ring: "ring-primary/35",
    bg: "bg-primary/8",
    text: "text-primary",
    dot: "bg-primary",
  },
  accent: {
    ring: "ring-accent/35",
    bg: "bg-accent/8",
    text: "text-accent",
    dot: "bg-accent",
  },
};

const StrategicAlpha = () => {
  return (
    <section className="py-28 relative bg-gradient-subtle overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={energyField}
          alt="Solar field with wind turbines at dawn"
          width={1920}
          height={1080}
          loading="lazy"
          className="w-full h-full object-cover opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="eyebrow mb-4">Investment Strategy</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Three Layers. <span className="text-gradient-yellow">One Energy Core.</span>
          </h2>
        </motion.div>

        {/* Concentric energy diagram */}
        <div className="relative mx-auto w-full max-w-[640px] aspect-square mb-20">
          <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
            <defs>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(var(--highlight))" stopOpacity="0.35" />
                <stop offset="100%" stopColor="hsl(var(--highlight))" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="200" r="190" fill="none" stroke="hsl(var(--accent))" strokeOpacity="0.25" strokeDasharray="3 6" />
            <circle cx="200" cy="200" r="130" fill="none" stroke="hsl(var(--primary))" strokeOpacity="0.3" strokeDasharray="3 6" />
            <circle cx="200" cy="200" r="70" fill="url(#coreGlow)" />
            <circle cx="200" cy="200" r="70" fill="none" stroke="hsl(var(--highlight))" strokeOpacity="0.5" />
          </svg>

          {/* Core label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Sun size={32} className="mx-auto text-[hsl(var(--highlight))]" strokeWidth={1.6} />
              <div className="mt-2 font-display text-sm font-bold text-foreground">Energy</div>
              <div className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">Core</div>
            </div>
          </div>

          {/* Ring 02 label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] pointer-events-none">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background border border-primary/30 text-[10px] font-mono uppercase tracking-widest text-primary">
              02 · Infrastructure
            </div>
          </div>

          {/* Ring 03 label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] pointer-events-none">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background border border-accent/30 text-[10px] font-mono uppercase tracking-widest text-accent">
              03 · Economies
            </div>
          </div>

          {/* Orbiting icons */}
          {[
            { x: 200, y: 70, icon: Building2, tone: "primary" as const },
            { x: 330, y: 200, icon: Building2, tone: "primary" as const },
            { x: 200, y: 330, icon: Building2, tone: "primary" as const },
            { x: 70, y: 200, icon: Building2, tone: "primary" as const },
          ].map((p, i) => (
            <motion.div
              key={`infra-${i}`}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full bg-background border border-primary/40 flex items-center justify-center shadow-card"
              style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
            >
              <p.icon size={16} className="text-primary" strokeWidth={1.6} />
            </motion.div>
          ))}
          {[
            { x: 290, y: 90, icon: Cpu },
            { x: 350, y: 290, icon: Cpu },
            { x: 110, y: 310, icon: Cpu },
            { x: 60, y: 110, icon: Cpu },
          ].map((p, i) => (
            <motion.div
              key={`econ-${i}`}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
              className="absolute w-9 h-9 -ml-[18px] -mt-[18px] rounded-full bg-background border border-accent/40 flex items-center justify-center shadow-card"
              style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
            >
              <p.icon size={14} className="text-accent" strokeWidth={1.6} />
            </motion.div>
          ))}
        </div>

        {/* Compact legend cards — keywords only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {layers.map((l, i) => {
            const t = toneMap[l.tone];
            return (
              <motion.div
                key={l.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bento-card ring-1 ${t.ring}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`font-mono text-[11px] tracking-widest ${t.text}`}>{l.n}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{l.role}</span>
                </div>
                <div className={`w-11 h-11 rounded-lg ${t.bg} flex items-center justify-center mb-4`}>
                  <l.icon size={20} strokeWidth={1.6} className={t.text} />
                </div>
                <h3 className="font-display text-base font-bold text-foreground mb-3">{l.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {l.chips.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground/80 bg-secondary/60 border border-border rounded-full px-2.5 py-1"
                    >
                      <span className={`w-1 h-1 rounded-full ${t.dot}`} />
                      {c}
                    </span>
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

export default StrategicAlpha;
