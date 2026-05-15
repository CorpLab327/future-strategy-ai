import { motion } from "framer-motion";

const lines = [
  { tone: "muted", text: "Most see solar panels as hardware." },
  { tone: "foreground", text: "We see the foundation of every economy that comes next." },
];

const pillars = [
  { label: "AI", note: "compute requires power" },
  { label: "Data Centers", note: "the silent factories of intelligence" },
  { label: "Smart Cities", note: "always-on civic infrastructure" },
  { label: "Carbon Markets", note: "the new monetary layer" },
  { label: "Mobility", note: "electrification of movement" },
  { label: "Web3 & Robotics", note: "machines that consume megawatts" },
];

const EnergyManifesto = () => {
  return (
    <section className="relative py-32 lg:py-40 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow-yellow opacity-60" />
      <div className="container max-w-6xl px-6 relative">
        <p className="eyebrow mb-8">01 — Thesis</p>

        <div className="space-y-3 mb-16">
          {lines.map((l, i) => (
            <motion.h2
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight max-w-4xl ${
                l.tone === "muted" ? "text-muted-foreground" : "text-foreground"
              }`}
            >
              {l.text}
            </motion.h2>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-16"
        >
          Renewable energy is the operating system powering the next century — the
          substrate beneath every meaningful technology, market, and lifestyle still
          to be built.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border border border-border">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-background p-6 hover:bg-card transition-colors group"
            >
              <p className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                {p.label}
              </p>
              <p className="text-[12px] text-muted-foreground leading-snug">{p.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnergyManifesto;