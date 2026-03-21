import { motion } from "framer-motion";

const FounderSection = () => {
  return (
    <section className="py-28 bg-gradient-subtle relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30 pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">
              The Philosophy
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card/40 border border-border/30 rounded-2xl p-8 md:p-12 backdrop-blur-sm"
          >
            <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-bold text-foreground leading-snug mb-8 italic">
              "Sophisticated & invisible AI — technology should empower, not overwhelm. We build systems that work behind the scenes so founders can focus on what matters."
            </blockquote>

            <div className="text-muted-foreground leading-relaxed font-light mb-6 text-sm sm:text-base space-y-4">
               <p>
                 Capital shouldn't be a privilege. Intelligence shouldn't be gatekept. We're here to arm the builders, the visionaries, the ones who see opportunity where others see risk — with AI consulting that delivers, capital strategies that open doors, and infrastructure advisory that scales.
               </p>
               <p>
                 From AI-powered data centre advisory in Southeast Asia to luxury renovation consulting in Hong Kong, from solar-integrated construction guidance to Nasdaq listing strategy — Suenos Group operates at the intersection of ambition and execution.
               </p>
            </div>

            <p className="font-serif text-lg sm:text-xl font-bold text-gradient-accent italic mb-8">
              This isn't a platform. It's a movement.
            </p>

            <div className="flex items-center gap-3 pt-6 border-t border-border/30">
              <div className="w-8 h-[2px] bg-accent rounded-full" />
              <span className="text-foreground/70 text-sm font-medium tracking-wide">
                — The Founding Team, Suenos Group
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
