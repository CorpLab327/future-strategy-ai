import { motion } from "framer-motion";
import { Sun, Server, Cpu, Wind, Users, LineChart, Gauge } from "lucide-react";
import solarFarm from "@/assets/cl-solar-farm-ecosystem.jpg";

// Hotspots positioned over the solar farm image (% based on 1920x1080)
const hotspots = [
  { x: 18, y: 38, icon: Sun, label: "Solar Generation", sub: "The Core Asset", tone: "highlight" as const },
  { x: 62, y: 28, icon: Wind, label: "Wind & Storage", sub: "Hybrid Power", tone: "highlight" as const },
  { x: 56, y: 55, icon: Server, label: "On-Site Data Center", sub: "Energy-Paired Compute", tone: "primary" as const },
  { x: 82, y: 72, icon: Cpu, label: "AI Compute Cluster", sub: "Powered by the Field", tone: "accent" as const },
  { x: 28, y: 78, icon: Gauge, label: "Smart Grid Node", sub: "Distribution Layer", tone: "primary" as const },
];

const toneText = {
  highlight: "text-[hsl(var(--highlight))]",
  primary: "text-primary",
  accent: "text-accent",
};
const toneBorder = {
  highlight: "border-[hsl(var(--highlight))]",
  primary: "border-primary",
  accent: "border-accent",
};
const toneBg = {
  highlight: "bg-[hsl(var(--highlight))]",
  primary: "bg-primary",
  accent: "bg-accent",
};

const lenses = [
  {
    n: "01",
    icon: Users,
    title: "Team",
    lead: "Operators we trust to build for decades.",
    points: [
      "Founder and management track record",
      "Domain expertise in energy or infrastructure",
      "Alignment of incentives and ownership",
      "Discipline under capital and regulatory pressure",
    ],
  },
  {
    n: "02",
    icon: LineChart,
    title: "Financial Numbers",
    lead: "Long-duration cash flows, not narrative growth.",
    points: [
      "Unit economics and contracted revenue",
      "Project IRR, payback and risk-adjusted yield",
      "Capital structure and refinancing pathway",
      "Balance-sheet resilience through cycles",
    ],
  },
  {
    n: "03",
    icon: Gauge,
    title: "Execution",
    lead: "From permit to power-on, on time and on spec.",
    points: [
      "Project pipeline and milestone delivery",
      "Permits, PPAs and regulatory readiness",
      "Construction, EPC and operating partners",
      "Measurable KPIs across the build cycle",
    ],
  },
];

const StrategicAlpha = () => {
  return (
    <section className="py-28 relative bg-background overflow-hidden">
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <p className="eyebrow mb-4">What We Invest In</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            One field. <span className="text-primary">An entire economy on top of it.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            Our investment universe lives inside a single image: a working solar farm.
            The panels are the core asset. The infrastructure built on and around them —
            data centers, AI compute, smart grids — is what turns clean energy into the
            backbone of the next economy.
          </p>
        </motion.div>

        {/* Annotated solar farm */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-border shadow-card"
        >
          <div className="relative aspect-[16/10] w-full">
            <img
              src={solarFarm}
              alt="Aerial view of a solar farm with wind turbines and an integrated data center"
              width={1920}
              height={1200}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Subtle gradient for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />

            {hotspots.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                <div className="flex items-center gap-2">
                  <div className={`relative w-9 h-9 rounded-full bg-background border-2 ${toneBorder[h.tone]} flex items-center justify-center shadow-md`}>
                    <h.icon size={16} className={toneText[h.tone]} strokeWidth={1.8} />
                    <span className={`absolute inset-0 rounded-full ${toneBg[h.tone]} opacity-30 animate-ping`} />
                  </div>
                  <div className="hidden sm:block bg-background/95 backdrop-blur border border-border rounded-md px-2.5 py-1.5 shadow-sm">
                    <div className={`font-display text-[12px] font-bold leading-tight ${toneText[h.tone]}`}>{h.label}</div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">{h.sub}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Caption strip */}
          <div className="bg-card/80 border-t border-border px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--highlight))]" />
              <span className="text-muted-foreground"><span className="text-foreground font-semibold">Energy</span> — solar, wind, storage</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-muted-foreground"><span className="text-foreground font-semibold">Infrastructure</span> — data centers, grid, real estate</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-muted-foreground"><span className="text-foreground font-semibold">Future Economies</span> — AI compute, automation</span>
            </div>
          </div>
        </motion.div>

        {/* Investment Lenses */}
        <div className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mb-12"
          >
            <p className="eyebrow mb-4">Investment Strategy</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Every project, evaluated through <span className="text-primary">three lenses.</span>
            </h2>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Before capital is committed, we examine every opportunity through the same
              three filters — the people, the numbers, and the ability to deliver.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border rounded-2xl overflow-hidden">
            {lenses.map((l, i) => (
              <motion.div
                key={l.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background p-8 hover:bg-card/60 transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-widest text-primary">{l.n}</span>
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
                    <l.icon size={20} strokeWidth={1.6} className="text-primary" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{l.title}</h3>
                <p className="text-sm text-foreground/80 mb-5 leading-relaxed">{l.lead}</p>
                <ul className="space-y-2.5">
                  {l.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-primary/60 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategicAlpha;
