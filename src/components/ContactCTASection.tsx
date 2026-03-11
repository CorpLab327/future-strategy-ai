import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const ContactCTASection = () => {
  return (
    <section className="py-28 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 leading-tight">
            Get Your Capital Readiness Score
          </h2>
          <p className="text-primary-foreground/45 leading-relaxed mb-10 font-light">
            Run the free AI diagnostic to understand your business positioning, capital readiness, and strategic opportunities — in under 2 minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/diagnostic"
              className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
            >
              <Sparkles size={15} />
              Run AI Diagnostic
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-primary-foreground/15 text-primary-foreground/70 px-8 py-3.5 rounded-md font-medium text-sm hover:border-ice/30 hover:text-ice transition-all"
            >
              Book Strategy Call
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTASection;
