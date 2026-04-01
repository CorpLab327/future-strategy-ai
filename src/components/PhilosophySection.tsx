import { motion } from "framer-motion";

const PhilosophySection = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.03] rounded-full blur-3xl" />

      <div className="container relative z-10 max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-accent text-xs tracking-[0.3em] uppercase mb-12 font-medium">Philosophy</p>
          
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-[1.3] tracking-tight mb-10">
            "The best AI is invisible. The best capital is patient.
            <br className="hidden sm:block" />
            <span className="text-gradient-accent"> We build companies where both converge.</span>"
          </blockquote>

          <div className="w-12 h-px bg-accent/30 mx-auto mb-6" />

          <p className="text-muted-foreground text-sm font-light">
            Our approach combines deep technical expertise with institutional-grade capital strategy — 
            creating ventures that are built to last, not just built to exit.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
