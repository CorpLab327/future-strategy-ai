import { motion } from "framer-motion";
import { Wrench, Globe, TrendingUp } from "lucide-react";

const valueAdds = [
  {
    icon: Wrench,
    title: "Technical Foundry",
    description: "We provide dedicated engineering time and AI resources to refine your product architecture and accelerate development cycles.",
    color: "blue" as const,
  },
  {
    icon: Globe,
    title: "Global Resources",
    description: "Deep APAC market access and operational scaling support. Local knowledge paired with global capital pathways.",
    color: "orange" as const,
  },
  {
    icon: TrendingUp,
    title: "The Series B Roadmap",
    description: "Hands-on preparation of metrics, strategy, and network for your next major round. We architect the bridge from Series A to Series B.",
    color: "blue" as const,
  },
];

const StrategicAlpha = () => {
  return (
    <section className="py-32 relative bg-gradient-subtle">
      <div className="container max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium text-accent tracking-widest uppercase mb-4">
            Strategic Alpha
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Beyond Capital: We Invest in Your Growth.
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto mt-5 font-light leading-relaxed">
            Capital is table stakes. We differentiate through hands-on technical partnership, 
            global resources, and strategic Series B preparation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valueAdds.map((item, i) => {
            const isBlue = item.color === "blue";
            const iconBg = isBlue ? "bg-primary/5" : "bg-accent/5";
            const iconColor = isBlue ? "text-primary" : "text-accent";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bento-card group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${iconBg} group-hover:scale-105 transition-transform duration-300`}>
                  <item.icon size={24} strokeWidth={1.5} className={iconColor} />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrategicAlpha;
