import { motion } from "framer-motion";
import { Users, Cpu, DollarSign, Building2, Handshake } from "lucide-react";

const nodes = [
  { icon: Users, label: "Founders & Innovators", delay: 0 },
  { icon: Cpu, label: "CorporateLab Platform", delay: 0.2, highlight: true },
  { icon: DollarSign, label: "Capital Intelligence", delay: 0.4 },
  { icon: Building2, label: "Infrastructure", delay: 0.5 },
  { icon: Handshake, label: "Investors & Partners", delay: 0.7 },
];

const EcosystemSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Ecosystem</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4 leading-tight">
            The CorporateLab Ecosystem
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Connecting innovators, capital providers, and infrastructure projects into one integrated platform.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2">
          {nodes.map((node, i) => (
            <div key={node.label} className="flex items-center gap-2 md:gap-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: node.delay, type: "spring", stiffness: 200 }}
                className={`flex flex-col items-center gap-3 px-6 py-5 rounded-xl border ${
                  node.highlight
                    ? "bg-gradient-accent border-ice/30 shadow-accent"
                    : "bg-card border-border/50"
                }`}
              >
                <node.icon size={24} className={node.highlight ? "text-accent-foreground" : "text-ice"} />
                <span className={`text-xs font-semibold text-center leading-tight ${node.highlight ? "text-accent-foreground" : "text-foreground"}`}>
                  {node.label}
                </span>
              </motion.div>
              {i < nodes.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: node.delay + 0.15 }}
                  className="text-ice/40 text-lg font-light hidden md:block"
                >
                  →
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
