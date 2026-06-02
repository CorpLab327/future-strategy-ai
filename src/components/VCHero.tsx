import { motion } from "framer-motion";

const VCHero = () => {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-white">
      <div className="container relative z-10 max-w-5xl px-6 sm:px-10 py-32 sm:py-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[11px] font-medium tracking-[0.32em] uppercase text-primary mb-10"
        >
          Corporate Lab · Single Family Office
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.02] tracking-[-0.035em] mb-10 max-w-4xl"
        >
          INTEGRATED INNOVATION.
          <br />
          <span className="text-primary">VERTICAL CONTROL.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-foreground/70 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-light"
        >
          A Single Family Office deploying permanent capital to scale full-stack,
          AI-driven ecosystems.
        </motion.p>
      </div>
    </section>
  );
};

export default VCHero;
