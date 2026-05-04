import { motion } from "framer-motion";
import { Clock, Cpu, Users } from "lucide-react";

const traits = [
  {
    icon: Clock,
    title: "Operational Time",
    body: "We deploy our own hours alongside capital — embedded with founders across product, infrastructure, and go-to-market decisions.",
  },
  {
    icon: Cpu,
    title: "Technical Resources",
    body: "Direct access to our proprietary AI stack, infrastructure assets, and operational data loops — the compounding edge of the O2O2O vertical.",
  },
  {
    icon: Users,
    title: "Engineering Teams",
    body: "Dedicated in-house engineering capacity that ventures can leverage on demand — accelerating builds without burning permanent headcount.",
  },
];

const FamilyOfficeAdvantage = () => {
  return (
    <section id="advantage" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow-orange opacity-40" />
      <div className="container max-w-6xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium text-accent tracking-widest uppercase mb-4">
            Operational Alpha
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            We Invest More <span className="text-gradient-accent">Than Capital.</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-5 font-light leading-relaxed">
            As a Single Family Office, we are not bound by traditional fund cycles. We invest
            our engineering time, technical blueprints, and global network to grow alongside
            our partners — ensuring a seamless transition to Series B fundraising.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {traits.map((trait, i) => (
            <motion.div
              key={trait.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/5 flex items-center justify-center mb-6">
                <trait.icon size={22} strokeWidth={1.5} className="text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {trait.title}
              </h3>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">
                {trait.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FamilyOfficeAdvantage;