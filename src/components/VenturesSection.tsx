import { motion } from "framer-motion";
import { Rocket, FlaskConical, BarChart3 } from "lucide-react";

const ventures = [
  {
    icon: Rocket,
    title: "Corporate Lab Strategic Fund Ventures",
    description: "A venture arm investing capital, technical time, and resources into early-stage founders across AI, infrastructure, and renewable energy.",
  },
  {
    icon: FlaskConical,
    title: "Corporate Lab Strategic Fund Incubator",
    description: "An intensive programme for Seed and Series A startups. Mentorship, capital readiness consulting, and strategic investor introductions.",
  },
  {
    icon: BarChart3,
    title: "Corporate Lab Strategic Fund Intelligence",
    description: "Proprietary data and analytics platform providing market intelligence, startup benchmarking, and deal flow insights.",
  },
];

const VenturesSection = () => {
  return (
    <section className="py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-purple-light text-[11px] font-semibold tracking-widest uppercase">Future Vision</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            Building the Next Generation Venture Platform
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Corporate Lab Strategic Fund is evolving into a full venture ecosystem — connecting capital, intelligence, and founder support at scale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {ventures.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/50 rounded-xl p-8 hover-lift hover:border-purple/20"
            >
              <div className="w-12 h-12 rounded-lg bg-purple/10 flex items-center justify-center mb-6">
                <v.icon size={22} className="text-purple-light" />
              </div>
              <h3 className="font-display text-lg font-semibold text-card-foreground mb-3">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-light">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VenturesSection;
