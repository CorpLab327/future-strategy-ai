import { motion } from "framer-motion";

const ThesisSection = () => {
  return (
    <section id="thesis" className="bg-white py-32 sm:py-40">
      <div className="container max-w-5xl px-6 sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[11px] tracking-[0.32em] uppercase text-primary mb-10"
        >
          The Thesis
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.1] max-w-3xl"
        >
          Vertical integration <span className="text-primary">as an asset class.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-3xl font-light"
        >
          Corporate Lab operates a closed-loop innovation ecosystem. We control the
          full stack — from the foundational energy and data infrastructure to the
          AI-driven SaaS applications that define the consumer experience. We don't
          just invest; we architect the future.
        </motion.p>
      </div>
    </section>
  );
};

export default ThesisSection;