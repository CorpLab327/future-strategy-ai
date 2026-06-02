import { motion } from "framer-motion";
import ValueStackDiagram from "./ValueStackDiagram";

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

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.1] max-w-3xl"
        >
          One ecosystem. <span className="text-primary">Three integrated tiers.</span>
        </motion.h2>

        <ValueStackDiagram />
      </div>
    </section>
  );
};

export default ValueStackSection;