import { motion } from "framer-motion";
import { Sun, Building2, Network } from "lucide-react";
import energyField from "@/assets/cl-energy-field.jpg";

const valueAdds = [
  {
    icon: Sun,
    title: "Renewable Energy Assets",
    description: "Direct investment into solar generation, storage, smart grids and government PPAs — the long-duration cash flows that underwrite everything else.",
    color: "blue" as const,
  },
  {
    icon: Building2,
    title: "Infrastructure Ecosystems",
    description: "Smart buildings, energy-positive real estate, mobility networks and data infrastructure — the physical layer powered by our energy assets.",
    color: "orange" as const,
  },
  {
    icon: Network,
    title: "Future Economy Extensions",
    description: "Selective exposure to AI, intelligent systems and digital economies — only where they are structurally enabled by, and reinforce, the energy thesis.",
    color: "blue" as const,
  },
];

const StrategicAlpha = () => {
  return (
    <section className="py-32 relative bg-gradient-subtle overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={energyField}
          alt="Solar field with wind turbines at dawn"
          width={1920}
          height={1080}
          loading="lazy"
          className="w-full h-full object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      </div>
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium text-[hsl(var(--highlight))] tracking-widest uppercase mb-4">
            Where We Invest
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            From Renewable Energy to <span className="text-gradient-yellow">Intelligent Infrastructure.</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-5 font-light leading-relaxed">
            We build and invest in the energy infrastructure powering future
            economies. Capital is deployed across three concentric layers — with
            energy always at the core.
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
