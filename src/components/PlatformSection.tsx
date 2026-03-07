import { motion } from "framer-motion";
import { Zap, LineChart, Users, Database } from "lucide-react";

const features = [
  { icon: Zap, title: "AI-Powered Insights", desc: "Real-time market intelligence and competitive analysis powered by proprietary machine learning models." },
  { icon: LineChart, title: "Predictive Analytics", desc: "Forecast funding outcomes, valuation trajectories, and market timing with data-driven precision." },
  { icon: Users, title: "Investor Matching", desc: "Smart matching with 2,000+ verified investors based on sector, stage, and geographic fit." },
  { icon: Database, title: "Deal Room", desc: "Secure, organized virtual data rooms with automated document management and investor tracking." },
];

const PlatformSection = () => {
  return (
    <section id="platform" className="py-24 bg-gradient-subtle">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">The Platform</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
              Intelligence That Drives{" "}
              <span className="text-gradient-gold">Decisions</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Our platform synthesizes market data, financial metrics, and investor behavior to give you an unfair advantage in capital markets.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-gold/10 flex items-center justify-center">
                    <f.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-foreground mb-1">{f.title}</h4>
                    <p className="text-muted-foreground text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual placeholder — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-card rounded-2xl shadow-elevated border border-border/50 p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-sm font-semibold text-foreground">Funding Pipeline</span>
                <span className="text-xs text-gold font-medium">Live</span>
              </div>
              {/* Mock chart bars */}
              <div className="flex items-end gap-2 h-40">
                {[40, 65, 50, 80, 70, 90, 75, 85, 60, 95, 80, 70].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                    className="flex-1 rounded-t bg-gradient-gold opacity-70 hover:opacity-100 transition-opacity"
                  />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border/50">
                {[
                  { label: "Active Deals", value: "24" },
                  { label: "Total Pipeline", value: "$18.5M" },
                  { label: "Avg. Close Rate", value: "68%" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-lg font-bold text-foreground">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gold/10 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-gold/5 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
