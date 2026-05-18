import { motion } from "framer-motion";
import { Users, LineChart, Gauge } from "lucide-react";
import EnergyEcosystemDiagram from "./cl/EnergyEcosystemDiagram";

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

        {/* Line-illustrated energy ecosystem */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-border bg-card/40 shadow-card"
        >
          <EnergyEcosystemDiagram />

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
