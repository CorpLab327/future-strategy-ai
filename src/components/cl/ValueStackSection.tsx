import { motion } from "framer-motion";
import verticalIntegrationSketch from "@/assets/vertical-integration-sketch.png";

const tierDetail = [
  {
    code: "T03",
    label: "Application",
    headline: "Where the stack meets the end user.",
    body:
      "Consumer-facing platforms, healthcare services and vertical AI software that monetise the compute and energy below.",
    metric: "Recurring revenue",
  },
  {
    code: "T02",
    label: "Intelligence",
    headline: "Compute and models, owned not rented.",
    body:
      "Proprietary AI clusters, models and data orchestration that turn raw electrons into operational leverage.",
    metric: "Margin expansion",
  },
  {
    code: "T01",
    label: "Foundation",
    headline: "The physical layer everything stands on.",
    body:
      "Solar farms, renewable storage, data centers and grid infrastructure — contracted, long-duration, real assets.",
    metric: "Contracted yield",
  },
];

const ValueStackSection = () => {
  return (
    <section id="stack" className="bg-white py-32 sm:py-40">
      <div className="container max-w-6xl px-6 sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[11px] tracking-[0.32em] uppercase text-primary mb-10"
        >
          The Stack
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.1]"
          >
            One ecosystem. <span className="text-primary">Three integrated tiers.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 text-base text-muted-foreground leading-relaxed"
          >
            We invest across the full value chain — from the electrons in the ground to
            the applications on the screen. Each tier compounds the one below it.
          </motion.p>
        </div>

        <div className="mt-16">
          <motion.img
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            src={verticalIntegrationSketch}
            alt="Vertical Integration: from foundational energy and infrastructure, through AI orchestration, to end-product applications — a closed-loop investment strategy."
            className="w-full h-auto mx-auto"
            loading="lazy"
          />
        </div>

        {/* Tier detail row */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-border/60">
          {tierDetail.map((t, i) => (
            <motion.div
              key={t.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 lg:p-10"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.25em] text-primary">{t.code}</span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                  {t.metric}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-3">{t.label}</h3>
              <p className="text-sm font-medium text-foreground mb-3 leading-snug">{t.headline}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueStackSection;