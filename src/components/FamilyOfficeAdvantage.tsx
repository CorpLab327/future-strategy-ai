import { motion } from "framer-motion";
import { Clock, Handshake, Globe2 } from "lucide-react";

const traits = [
  {
    icon: Clock,
    title: "Patience",
    body: "Our capital is permanent. We are not bound by fund cycles or forced exits — we hold for value creation across decades.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    body: "We invest dedicated time and technical expertise alongside liquidity, embedding with founders to architect durable advantage.",
  },
  {
    icon: Globe2,
    title: "Power",
    body: "A global network across the APAC-Global axis — strategic introductions, M&A optionality, and the bridge to Series B and beyond.",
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
            The Family Office Advantage
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Patience. Partnership. Power.
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto mt-5 font-light leading-relaxed">
            Unlike traditional funds, our capital is permanent. We invest not just money, but
            our dedicated time, technical expertise, and global network to bridge the path to
            Series B and long-term market leadership.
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